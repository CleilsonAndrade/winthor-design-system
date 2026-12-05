// DS-R05.2: scoped select finishing in the isolated public preview only.
const {test,before,after}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright');
const {expect}=require('playwright/test');
const base=process.env.DS_PREVIEW_URL;
if(!base)throw new Error('Set DS_PREVIEW_URL to the isolated local preview.');
const out=process.env.DS_SELECT_EVIDENCE_DIR;
let browser;const contexts=new Map(),records=[];
before(async()=>{if(out)fs.mkdirSync(out,{recursive:true});browser=await chromium.launch({headless:true,...(process.env.BROWSER_EXECUTABLE?{executablePath:process.env.BROWSER_EXECUTABLE}:{})});for(const tailwind of [true,false]){const c=await browser.newContext();if(!tailwind){await c.route('https://cdn.tailwindcss.com/**',r=>r.abort());await c.addInitScript(()=>{window.tailwind={};});}contexts.set(tailwind,c);}});
after(async()=>{await browser?.close();if(out)fs.writeFileSync(path.join(out,'selects.json'),JSON.stringify(records,null,2));});
for(const tailwind of [true,false])for(const width of [1280,390,320])for(const name of ['input_field','angular','loading']){
 test(`${name} selects at ${width}px, Tailwind ${tailwind?'on':'off'}`,async()=>{
  const p=await contexts.get(tailwind).newPage();await p.setViewportSize({width,height:1000});const errors=[];p.on('pageerror',e=>errors.push(e.message));
  try{await p.goto(base+'/'+(name==='angular'?'angular/':'component_'+name+'/code.html'),{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
   if(out){if(tailwind)await p.screenshot({path:path.join(out,`after-${name}-${width}.png`),fullPage:true});else await p.locator('select.eb-select').first().screenshot({path:path.join(out,`no-tailwind-${name}-${width}.png`)});}
   const controls=[];
   for(const select of await p.locator('select.eb-select').all()){
    const metrics=await select.evaluate(e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect();return{id:e.id,appearance:s.appearance,image:s.backgroundImage,repeat:s.backgroundRepeat,position:s.backgroundPosition,imageSize:s.backgroundSize,paddingRight:parseFloat(s.paddingRight),height:r.height,radius:s.borderRadius,font:s.fontFamily,size:s.fontSize,value:e.value,options:[...e.options].map(o=>o.value)};});
    assert.equal(metrics.height,40);assert.equal(metrics.radius,'12px');assert.equal(metrics.size,'14px');assert.match(metrics.font,/Inter/);assert.equal(metrics.appearance,'none');assert.match(metrics.image,/data:image\/svg\+xml/);assert.equal(metrics.repeat,'no-repeat');assert.equal(metrics.imageSize,'20px 20px');assert.equal(metrics.paddingRight,40);assert.ok(metrics.paddingRight>=20+8+8,'arrow clearance');
    await select.focus();assert.equal(await select.evaluate(e=>e===document.activeElement),true);assert.notEqual(await select.evaluate(e=>getComputedStyle(e).boxShadow),'none');
    await p.keyboard.press('Home');await p.keyboard.press('ArrowDown');await expect(select).toHaveValue(metrics.options[1]);await p.keyboard.press('Escape');await select.selectOption(metrics.value);
    if((name==='input_field'&&metrics.id==='search-mode')||(name==='angular'&&!metrics.id)){const input=name==='input_field'?p.locator('#search-value'):p.locator('app-search-mode-example input');await input.fill('Anterior');await select.selectOption('code');await expect(input).toHaveValue('');await select.selectOption('name');}
    await select.evaluate(e=>e.disabled=true);await expect(select).toBeDisabled();await p.locator('h1').evaluate(e=>{e.tabIndex=-1;e.focus();});await select.scrollIntoViewIfNeeded();const r=await select.boundingBox();const disabledValue=await select.inputValue();await p.mouse.click(r.x+r.width-15,r.y+r.height/2);assert.equal(await select.evaluate(e=>e===document.activeElement),false);await expect(select).toHaveValue(disabledValue);await select.evaluate(e=>e.disabled=false);
    controls.push({...metrics,keyboard:true,focus:true,disabled:true});
   }
   if(tailwind&&name==='input_field'){const legacy=await p.locator('select:not(.eb-select)').first().evaluate(e=>getComputedStyle(e).backgroundImage);assert.equal(controls[0].image,legacy,'same chevron as legacy prototype');}
   assert.deepEqual(errors,[]);records.push({width,name,tailwind,controls});
  }finally{await p.close();}
 });
}
test('touch on the arrow reaches native select; disabled preserves value',async()=>{
 const c=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 try{for(const name of ['input_field','angular','loading']){const p=await c.newPage();await p.goto(base+'/'+(name==='angular'?'angular/':'component_'+name+'/code.html'),{waitUntil:'networkidle'});const select=p.locator('select.eb-select').first();await select.scrollIntoViewIfNeeded();await select.evaluate(e=>e.addEventListener('pointerdown',ev=>window.selectPointer=ev.pointerType));let r=await select.boundingBox();await p.touchscreen.tap(r.x+r.width-16,r.y+r.height/2);assert.equal(await p.evaluate(()=>window.selectPointer),'touch');await p.keyboard.press('Escape');await select.evaluate(e=>e.disabled=true);await p.locator('h1').evaluate(e=>{e.tabIndex=-1;e.focus();});await select.scrollIntoViewIfNeeded();r=await select.boundingBox();const value=await select.inputValue();await p.touchscreen.tap(r.x+r.width-16,r.y+r.height/2);assert.equal(await select.evaluate(e=>e===document.activeElement),false);await expect(select).toHaveValue(value);records.push({name,touch:true,disabled:true});await p.close();}}finally{await c.close();}
});
