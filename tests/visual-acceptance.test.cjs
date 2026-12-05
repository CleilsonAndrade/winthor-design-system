// DS-R05.1: local preview only. No installation, consumer changes or public tunnel.
const {test,before,after}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {chromium}=require('playwright');
const {expect}=require('playwright/test');
const base=process.env.DS_PREVIEW_URL;
if(!base)throw new Error('Set DS_PREVIEW_URL to the isolated local preview, not a repository server.');
const out=process.env.DS_VISUAL_EVIDENCE_DIR;
const measurements=[];
let browser,context;
const near=(a,b,label)=>assert.ok(Math.abs(a-b)<=1,`${label}: ${a} vs ${b}`);
async function ready(page,name){
  await page.goto(base+'/'+(name==='angular'?'angular/':'component_'+name+'/code.html'),{waitUntil:'networkidle'});
  await page.evaluate(()=>document.fonts.ready);
  assert.ok(await page.evaluate(()=>[...document.fonts].some(f=>f.family==='Inter'&&f.status==='loaded')),'Inter must actually load');
}
async function geometry(locator){return locator.evaluate(el=>{const r=el.getBoundingClientRect(),s=getComputedStyle(el);return{x:r.x,right:r.right,top:r.y+scrollY,width:r.width,height:r.height,radius:s.borderRadius,border:s.border,font:s.fontFamily,size:s.fontSize,line:s.lineHeight,padding:s.padding,bg:s.backgroundColor};});}
async function shot(page,name){if(out)await page.screenshot({path:path.join(out,name+'.png'),fullPage:true});}
before(async()=>{if(out)fs.mkdirSync(out,{recursive:true});browser=await chromium.launch({headless:true,...(process.env.BROWSER_EXECUTABLE?{executablePath:process.env.BROWSER_EXECUTABLE}:{})});context=await browser.newContext();});
after(async()=>{await browser?.close();if(out)fs.writeFileSync(path.join(out,'geometry.json'),JSON.stringify(measurements,null,2));});
for(const width of [1440,1280,768,390,320]){
 test(`alignment, controls, actions, search and legibility at ${width}px`,async()=>{
  const p=await context.newPage();await p.setViewportSize({width,height:1000});const errors=[];p.on('pageerror',e=>errors.push(e.message));
  try{
   await ready(p,'card');
   const old=await geometry(p.locator('[data-component-id="card-elevated"]')),kpi=await geometry(p.locator('.eb-card-kpi'));
   near(old.x,kpi.x,'card left');near(old.right,kpi.right,'card right');
   const money=await p.locator('.eb-kpi-value').evaluate(e=>({text:e.textContent,width:e.clientWidth,scroll:e.scrollWidth,size:getComputedStyle(e).fontSize,overflow:getComputedStyle(e).textOverflow}));
   assert.equal(money.text,'R$ 123.456.789.012,34');assert.ok(money.scroll<=money.width);assert.equal(money.size,width<=600?'20px':'24px');assert.notEqual(money.overflow,'ellipsis');
   measurements.push({width,kind:'cards',old,kpi,money});await shot(p,'card-'+width);
   await ready(p,'input_field');
   const inputOld=await geometry(p.locator('[data-component-id="input-field-text"]').locator('..')),inputNew=await geometry(p.locator('#mode-search'));
   near(inputOld.x,inputNew.x,'form left');near(inputOld.right,inputNew.right,'form right');
   const searchInput=await geometry(p.locator('#search-value')),mode=await geometry(p.locator('#search-mode')),searchButton=await geometry(p.locator('#mode-search button'));
   if(width>=1024){near(mode.top,searchInput.top,'search controls');near(searchButton.top,searchInput.top,'search button');}
   else assert.ok(searchInput.top>mode.top&&searchButton.top>searchInput.top,'stacked search');
   const gap=await p.locator('#search-value').evaluate(e=>({label:e.getBoundingClientRect().top-e.labels[0].getBoundingClientRect().bottom,help:document.getElementById('search-hint').getBoundingClientRect().top-e.getBoundingClientRect().bottom,name:e.labels[0].textContent}));
   near(gap.label,6,'label gap');near(gap.help,6,'help gap');assert.equal(gap.name,'Nome');
   await p.locator('#search-value').fill('Anterior');await p.locator('#search-mode').selectOption('code');await expect(p.locator('#search-value')).toHaveValue('');await p.locator('#search-value').fill('123');await p.locator('#mode-search button').click();await expect(p.locator('#search-result')).toContainText('"code":"123"');
   const box=p.locator('#example-checkbox');await box.focus();await p.keyboard.press('Space');await expect(box).toBeChecked();
   measurements.push({width,kind:'search',inputOld,inputNew,mode,searchInput,searchButton,gap});await shot(p,'input_field-'+width);
   await ready(p,'table');await shot(p,'table-'+width);
   const tables=[];
   for(const region of await p.locator('[data-component-type="table"]').all()){
    const before=await region.evaluate(e=>({id:e.dataset.componentId,width:e.clientWidth,scroll:e.scrollWidth,description:e.querySelector('tbody td:nth-child(2)').getBoundingClientRect().width}));
    if(width<=390){assert.ok(before.scroll>before.width,'internal table scroll');assert.ok(before.description>=150,'readable description width');await region.scrollIntoViewIfNeeded();const r=await region.boundingBox();await p.mouse.move(r.x+Math.min(r.width/2,100),r.y+20);await p.mouse.wheel(600,0);await expect.poll(()=>region.evaluate(e=>e.scrollLeft)).toBeGreaterThan(0);}
    tables.push({...before,scrollLeft:await region.evaluate(e=>e.scrollLeft)});
   }
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));measurements.push({width,kind:'tables',tables});if(width<=390)await shot(p,'table-scrolled-'+width);
   await ready(p,'loading');const htmlControls=[];
   for(const sel of ['#layout','#outcome','#delay','#loading-controls button'])htmlControls.push(await geometry(p.locator(sel)));
   for(const c of htmlControls){near(c.height,40,'HTML control height');assert.equal(c.radius,'12px');assert.equal(c.size,'14px');}
   await shot(p,'loading-'+width);
   await ready(p,'angular');
   const angularControls=[];for(const sel of ['#angular-layout','#angular-outcome','#angular-delay','app-loading-example .eb-btn-primary'])angularControls.push(await geometry(p.locator(sel)));
   for(let i=0;i<angularControls.length;i++){const a=angularControls[i],h=htmlControls[i];near(a.height,h.height,'HTML/Angular height');assert.equal(a.radius,h.radius);assert.equal(a.size,h.size);assert.equal(a.border,h.border);assert.equal(a.padding,h.padding);}
   const secondary=await geometry(p.locator('#angular-destroy')),primary=angularControls[3],row=await geometry(p.locator('app-loading-example .eb-card-footer'));
   near(secondary.height,primary.height,'action height');assert.notEqual(primary.bg,secondary.bg);assert.ok(secondary.width<row.width-1,'secondary must not stretch');assert.ok(primary.top>=secondary.top-1);
   if(Math.abs(primary.top-secondary.top)<=1)assert.ok(primary.x-secondary.right>=11,'action gap');
   const query=p.locator('app-search-mode-example');await query.locator('input').fill('Antigo');await query.locator('select').selectOption('code');await expect(query.locator('input')).toHaveValue('');await query.locator('input').fill('abc');await expect(query.getByRole('button')).toBeDisabled();await query.locator('input').fill('123');await expect(query.getByRole('button')).toBeEnabled();await query.getByRole('button').click();await expect(p.locator('#angular-search-result')).toHaveText('code: 123');
   const aq=await geometry(query.locator('input')),am=await geometry(query.locator('select')),ab=await geometry(query.getByRole('button'));
   if(width>=1024){near(aq.top,am.top,'Angular search controls');near(ab.top,aq.top,'Angular search action');}else assert.ok(aq.top>am.top&&ab.top>aq.top);
   measurements.push({width,kind:'controls-actions',htmlControls,angularControls,primary,secondary,row});await shot(p,'angular-'+width);
   assert.deepEqual(errors,[]);assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  }finally{await p.close();}
 });
 test(`skeleton geometry matches final content at ${width}px`,async()=>{
  const p=await context.newPage();await p.setViewportSize({width,height:1000});
  try{for(const angular of [false,true]){
   await ready(p,angular?'angular':'loading');
   for(const layout of ['table','card']){
    const prefix=angular?'#angular-':'#';await p.locator(prefix+'layout').selectOption(layout);await p.locator(prefix+'outcome').selectOption('success');await p.locator(prefix+'delay').fill('0');
    const button=angular?p.locator('app-loading-example .eb-btn-primary'):p.locator('#loading-controls button');await button.click();
    const status=angular?p.locator('app-loading-example [role=status]'):p.locator('#loading-status');await expect(status).toContainText('concluído');
    const final=angular?p.locator('app-loading-example section '+(layout==='table'?'.eb-table-wrap':'.eb-card')):p.locator('#loading-result '+(layout==='table'?'.eb-table-wrap':'.eb-card'));
    const finalBox=await geometry(final);await shot(p,(angular?'angular-':'')+'final-'+layout+'-'+width);
    await p.locator(prefix+'delay').fill('5000');await button.click();
    const skeleton=angular?p.locator('app-loading-example '+(layout==='table'?'.eb-skeleton-table':'.eb-skeleton-card')):p.locator('[data-component-id="loading-skeleton-'+layout+'"] '+(layout==='card'?'.eb-card':''));
    await expect(skeleton).toBeVisible({timeout:3000});const skeletonBox=await geometry(skeleton);
    measurements.push({width,kind:'skeleton',angular,layout,finalBox,skeletonBox,heightDifference:skeletonBox.height-finalBox.height});
    await shot(p,(angular?'angular-':'')+'loading-'+layout+'-'+width);
    near(skeletonBox.width,finalBox.width,'skeleton width');near(skeletonBox.height,finalBox.height,'skeleton height');
    near(skeletonBox.top,finalBox.top,'skeleton position');await p.emulateMedia({reducedMotion:'reduce'});assert.equal(await skeleton.locator('.eb-skeleton').first().evaluate(e=>getComputedStyle(e).animationName),'none');
   }
  }}finally{await p.close();}
 });
}
