// Local-only verification. Uses existing Sass and Playwright; no installation/network APIs.
const {test, before, after} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const http = require('node:http');
const {execFileSync} = require('node:child_process');
const sass = require(process.env.SASS_MODULE || 'sass');
const {chromium} = require('playwright');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root,p),'utf8');
const git = (...args) => execFileSync('git',['--no-pager',...args],{cwd:root});
const evidence = process.env.DS_EVIDENCE_DIR;
const baseline = git('show','v1.1.0:styles/enterprise-b2b.scss').toString();
const candidate = read('styles/enterprise-b2b.scss');
const oldCSS = sass.compileString(baseline).css;
const newCSS = sass.compileString(candidate).css;
let server, browser, base;
const records = [];
async function pageAt(name) {
  const page = await browser.newPage();
  await page.route('**/*', route => route.request().url().startsWith(base) ? route.continue() : route.abort());
  await page.addInitScript(() => { window.tailwind = {}; });
  page.on('pageerror', error => { records.push({page:name,error:error.message}); });
  await page.goto(`${base}/${name}/code.html`);
  return page;
}
before(async () => {
  if(evidence) fs.mkdirSync(evidence,{recursive:true});
  server = http.createServer((req,res) => {
    if (req.url === '/styles/enterprise-b2b.css') { res.setHeader('Content-Type','text/css'); res.end(newCSS); return; }
    const file = path.resolve(root,'.'+decodeURIComponent(req.url.split('?')[0]));
    if (!file.startsWith(root+path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {res.writeHead(404);res.end();return;}
    res.setHeader('Content-Type',file.endsWith('.html')?'text/html':'text/plain');res.end(fs.readFileSync(file));
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  base = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch({headless:true,...(process.env.BROWSER_EXECUTABLE ? {executablePath:process.env.BROWSER_EXECUTABLE} : {})});
});
after(async () => {
  await browser?.close();
  if(server) await new Promise(resolve=>server.close(resolve));
  if(evidence) {
    fs.mkdirSync(evidence,{recursive:true});
    fs.writeFileSync(path.join(evidence,'baseline.css'),oldCSS);
    fs.writeFileSync(path.join(evidence,'candidate.css'),newCSS);
    fs.writeFileSync(path.join(evidence,'measurements.json'),JSON.stringify({sass:sass.info,base:'v1.1.0',head:git('rev-parse','HEAD').toString().trim(),records},null,2));
  }
  assert.equal(records.filter(r=>r.error).length,0,'Browser script errors: '+JSON.stringify(records.filter(r=>r.error)));
});
test('existing SCSS and compiled CSS remain byte-identical prefixes; only nine new eb classes',()=>{
  assert.ok(candidate.startsWith(baseline));
  assert.ok(newCSS.startsWith(oldCSS.trimEnd()+'\n'));
  const classes = text => new Set(text.match(/\.eb-[a-z][a-z0-9-]*/g));
  const old = classes(oldCSS), next = classes(newCSS);
  assert.deepEqual([...old].filter(c=>!next.has(c)),[]);
  assert.deepEqual([...next].filter(c=>!old.has(c)).sort(),['.eb-semantic-light','.eb-skeleton','.eb-skeleton-table','.eb-skeleton-card','.eb-spinner','.eb-card-kpi','.eb-kpi-value','.eb-kpi-support','.eb-checkbox'].sort());
  records.push({oldClasses:old.size,newClasses:next.size,prefixIdentical:true});
});
test('login contents and executable mode preserved; package version and allowlist valid',()=>{
  assert.deepEqual(fs.readFileSync(path.join(root,'login/code.html')),git('show','HEAD:login/code.html'));
  assert.equal(fs.statSync(path.join(root,'login/code.html')).mode & 0o111,0o111);
  assert.equal(git('ls-files','-s','login/code.html').toString().split(' ')[0],'100755');
  const pkg=JSON.parse(read('package.json'));
  assert.match(pkg.version,/^\d+\.\d+\.\d+$/);
  assert.deepEqual(pkg.files,['styles/','tools/verificar-telas.mjs']);
  const packDir=fs.mkdtempSync(path.join(evidence || '/tmp','ds-r04-pack-'));
  const pack=JSON.parse(execFileSync('npm',['pack','--pack-destination',packDir,'--json','--ignore-scripts'],{cwd:root,env:{...process.env,npm_config_cache:path.join(evidence || '/tmp','ds-r04-npm-cache')}}))[0];
  assert.deepEqual(pack.files.map(f=>f.path).sort(),['README.md','package.json','styles/enterprise-b2b.scss','tools/verificar-telas.mjs']);
  execFileSync('tar',['-xzf',path.join(packDir,pack.filename),'-C',packDir]);
  assert.equal(sass.compileString("@use 'package/styles/enterprise-b2b';",{loadPaths:[packDir]}).css,newCSS);
  records.push({package:pack.files.map(f=>f.path),loginMode:'100755',packedImportIdentical:true});
});
test('native disclosure markers are hidden without replacing the native select indicator',()=>{
  assert.match(candidate,/summary\s*\{[^}]*list-style:\s*none/s);
  assert.match(candidate,/summary::marker\s*\{[^}]*content:\s*''/s);
  assert.match(candidate,/summary::-webkit-details-marker\s*\{[^}]*display:\s*none/s);
  assert.doesNotMatch(candidate,/\.eb-input,\s*\.eb-select\s*\{[^}]*appearance:/s);
  const page=fs.readFileSync(path.join(root,'component_button/code.html'),'utf8');
  assert.match(page,/data-component-variant="destructive"[^>]*>\s*<span class="material-symbols-outlined" aria-hidden="true">delete<\/span>/);
});
test('Markdown file links and component catalogue point to existing files',()=>{
  for (const name of fs.readdirSync(root).filter(n=>n.endsWith('.md'))) {
    const text=read(name);
    for(const [,target] of text.matchAll(/\]\(([^\s)]+)\)/g)) {
      if(/^(https?:|#)/.test(target)) continue;
      const file=target.split('#')[0];
      assert.ok(fs.existsSync(path.resolve(root,file)),`${name}: ${target}`);
    }
  }
  for(const [,file] of read('enterprise_b2b_design_system.md').matchAll(/→ `(component_[^`]+\/code.html)`/g))
    assert.ok(fs.existsSync(path.join(root,file)),file);
});
function fakeClock() {
  let now=0,id=0; const jobs=new Map();
  return {jobs, schedule(fn,ms){jobs.set(++id,{fn,at:now+ms});return id;},cancel(i){jobs.delete(i);},
    tick(ms){const end=now+ms;while(true){const next=[...jobs].filter(([,v])=>v.at<=end).sort((a,b)=>a[1].at-b[1].at||a[0]-b[0])[0];if(!next)break;now=next[1].at;jobs.delete(next[0]);next[1].fn();}now=end;}};
}
test('loading controller timing, terminal outcomes, restart and destroy with deterministic clock',()=>{
  const source=read('component_loading/code.html').split('class LoadingDemo {')[1].split("const region =")[0];
  const Demo=vm.runInNewContext('class LoadingDemo {'+source+';LoadingDemo');
  for(const delay of [0,999,1000]) {const c=fakeClock(),states=[];const d=new Demo(s=>states.push(s),c.schedule,c.cancel);d.start('table','success',delay);c.tick(2000);assert.ok(states.every(s=>!s.visible));assert.equal(c.jobs.size,0);}
  for(const outcome of ['success','empty','error']) {const c=fakeClock(),states=[];const d=new Demo(s=>states.push(s),c.schedule,c.cancel);d.start('card',outcome,1800);c.tick(999);assert.equal(states.length,1);c.tick(1);assert.equal(states.at(-1).message,'Carregando');c.tick(800);assert.equal(states.at(-1).busy,false);assert.equal(states.at(-1).outcome,outcome);assert.equal(c.jobs.size,0);}
  const c=fakeClock(),states=[];const d=new Demo(s=>states.push(s),c.schedule,c.cancel);d.start('table','error',5000);d.start('dynamic','success',1500);c.tick(2000);assert.equal(states.at(-1).outcome,'success');assert.equal(c.jobs.size,0);d.start('card','empty',5000);d.destroy();const count=states.length;c.tick(6000);d.start('card','success',1);assert.equal(states.length,count);assert.equal(c.jobs.size,0);
});
test('safe triangle geometric inclusion, exclusion and degenerate case',()=>{
  const source=read('component_navigation/code.html').split('function insideSafeTriangle')[1].split('    (function ()')[0];
  const inside=vm.runInNewContext('function insideSafeTriangle'+source+';insideSafeTriangle');
  const origin={x:100,y:100},left={x:0,y:200},right={x:200,y:200};
  assert.equal(inside({x:110,y:150},origin,left,right),true);
  assert.equal(inside({x:190,y:110},origin,left,right),false);
  assert.equal(inside({x:100,y:150},origin,left,left),false);
});
test('browser loading lifecycle, structure and reduced motion',async()=>{
  const page=await pageAt('component_loading');
  await page.clock.install();
  await page.locator('#delay').fill('999');await page.getByRole('button',{name:'Carregar exemplo'}).click();await page.clock.runFor(999);
  assert.equal(await page.locator('#indicator').isVisible(),false);
  assert.match(await page.locator('#loading-status').textContent(),/concluído/);
  for (const [layout,id] of [['table','loading-skeleton-table'],['card','loading-skeleton-card'],['dynamic','loading-spinner']]) {
    await page.locator('#layout').selectOption(layout);await page.locator('#delay').fill('1800');await page.locator('#outcome').selectOption('empty');
    await page.getByRole('button',{name:'Carregar exemplo'}).click();await page.clock.runFor(1000);
    assert.equal(await page.locator(`[data-component-id="${id}"]`).isVisible(),true);
    assert.equal(await page.locator('#loading-region').getAttribute('aria-busy'),'true');
    if(evidence) await page.screenshot({path:path.join(evidence,id+'.png'),fullPage:true});
    await page.clock.runFor(800);assert.equal(await page.locator('#loading-status').textContent(),'Nenhum resultado.');
  }
  await page.emulateMedia({reducedMotion:'reduce'});
  assert.equal(await page.locator('.eb-spinner').evaluate(el=>getComputedStyle(el).animationName),'none');
  assert.equal(await page.locator('.eb-skeleton').first().evaluate(el=>getComputedStyle(el).animationName),'none');
  await page.close();
});
test('exclusive search mode clears residual value and validates only active input',async()=>{
  const page=await pageAt('component_input_field');
  await page.locator('#search-value').fill('Item anterior');
  await page.locator('#search-mode').selectOption('code');
  assert.equal(await page.locator('#search-value').inputValue(),'');
  assert.equal(await page.locator('#mode-search').evaluate(f=>f.checkValidity()),false);
  await page.locator('#search-value').fill('abc');assert.equal(await page.locator('#mode-search').evaluate(f=>f.checkValidity()),false);
  await page.locator('#search-value').fill('123');
  assert.deepEqual(await page.locator('#mode-search').evaluate(f=>Object.fromEntries(new FormData(f))),{mode:'code',code:'123'});
  await page.locator('#mode-search button').click();assert.match(await page.locator('#search-result').textContent(),/"code":"123"/);
  await page.locator('#search-mode').selectOption('name');await page.locator('#search-value').fill('Novo item');
  assert.deepEqual(await page.locator('#mode-search').evaluate(f=>Object.fromEntries(new FormData(f))),{mode:'name',name:'Novo item'});
  assert.equal(await page.locator('#search-value').evaluate(el=>el.labels[0].textContent.trim()),'Nome');
  await page.close();
});
test('native checkbox label, keyboard, first line, target and disabled',async()=>{
  const page=await pageAt('component_input_field');await page.setViewportSize({width:320,height:700});
  const box=page.locator('#example-checkbox');const label=page.locator('[data-component-id="checkbox-accessible"]');
  await label.locator('span').click();assert.equal(await box.isChecked(),true);
  await page.locator('#mode-search button').focus();await page.keyboard.press('Tab');
  assert.equal(await box.evaluate(el=>el===document.activeElement),true);
  await page.keyboard.press('Space');assert.equal(await box.isChecked(),false);
  assert.equal(await box.evaluate(el=>el.matches(':focus-visible')),true);
  const rect=await box.boundingBox(),text=await label.locator('span').boundingBox();
  assert.ok(rect.width>=24&&rect.height>=24);assert.ok(Math.abs(rect.y-text.y)<1);
  const disabled=page.locator('.eb-checkbox input:disabled');const disabledRect=await disabled.locator('..').boundingBox();await page.mouse.click(disabledRect.x+40,disabledRect.y+12);assert.equal(await disabled.isChecked(),false);
  records.push({checkbox:rect,firstLineY:text.y});await page.close();
  const card=await pageAt('component_card');const tile=card.locator('[data-component-id="card-interactive-2"]');
  await tile.locator('strong').click();assert.equal(await tile.locator('input').isChecked(),true);
  await tile.locator('input').focus();await card.keyboard.press('Space');assert.equal(await tile.locator('input').isChecked(),false);await card.close();
});
test('form pair secondary never submits; KPI stays within narrow card',async()=>{
  const page=await pageAt('component_button');const form=page.locator('[data-component-id="button-form-pair"]');
  await form.evaluate(el=>{el.dataset.submits='0';el.addEventListener('submit',()=>el.dataset.submits=String(Number(el.dataset.submits)+1));});
  await form.getByRole('button',{name:'Cancelar'}).click();assert.equal(await form.getAttribute('data-submits'),'0');
  await form.getByRole('button',{name:'Salvar'}).click();assert.equal(await form.getAttribute('data-submits'),'1');await page.close();
  const card=await pageAt('component_card');await card.setViewportSize({width:320,height:700});
  const value=card.locator('.eb-kpi-value');const metrics=await value.evaluate(el=>({width:el.clientWidth,scroll:el.scrollWidth,font:getComputedStyle(el).fontSize,weight:getComputedStyle(el).fontWeight,variant:getComputedStyle(el).fontVariantNumeric}));
  assert.ok(metrics.scroll<=metrics.width);assert.equal(metrics.font,'20px');assert.equal(metrics.weight,'700');assert.equal(metrics.variant,'tabular-nums');records.push({kpi:metrics});if(evidence) await card.locator('.eb-card-kpi').screenshot({path:path.join(evidence,'kpi-mobile.png')});await card.close();
});
function luminance(rgb){return rgb.map(n=>{n/=255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4;}).reduce((s,n,i)=>s+n*[.2126,.7152,.0722][i],0);}
test('semantic variant rendered contrast >=4.5:1 including nested text and link',async()=>{
  for(const name of ['component_alert','component_badge']) {
    const page=await pageAt(name);
    const variants=name==='component_alert'?['info','success','warning','danger']:['info','success','warning','danger'];
    for(const variant of variants) {
      const data=await page.locator('.eb-semantic-light').evaluate((el,variant)=>{
        const base=el.classList.contains('eb-alert')?'eb-alert':'eb-badge';el.className=`${base} ${base}-${variant} eb-semantic-light`;
        el.innerHTML='<strong>Titre de exemplo</strong><span>Texto de exemplo</span><a href="#">Detalhes</a>';
        return {background:getComputedStyle(el).backgroundColor,colors:[...el.children].map(c=>getComputedStyle(c).color)};
      },variant);
      const bg=data.background.match(/[\d.]+/g).slice(0,3).map(Number);const ratios=data.colors.map(color=>{const fg=color.match(/[\d.]+/g).slice(0,3).map(Number);const a=luminance(bg),b=luminance(fg);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);});
      assert.ok(ratios.every(n=>n>=4.5),JSON.stringify({name,variant,data,ratios}));records.push({name,variant,...data,ratios});
    }await page.close();
  }
});
test('navigation default click, Escape, touch and optional triangle timeout',async()=>{
  const page=await pageAt('component_navigation');await page.emulateMedia({reducedMotion:'reduce'});await page.clock.install();
  const trigger=page.locator('.nav-dropdown-trigger').first();const group=trigger.locator('..');
  await trigger.dispatchEvent('pointerenter',{pointerType:'mouse'});assert.notEqual(await trigger.getAttribute('aria-expanded'),'true');
  await trigger.click();assert.equal(await trigger.getAttribute('aria-expanded'),'true');
  const pill=await page.locator('#nav-slide-pill').getAttribute('style');await page.keyboard.press('Escape');assert.equal(await trigger.getAttribute('aria-expanded'),'false');assert.equal(await trigger.evaluate(el=>el===document.activeElement),true);
  await page.locator('#pointer-example').check();
  await trigger.dispatchEvent('pointerenter',{pointerType:'touch'});assert.equal(await trigger.getAttribute('aria-expanded'),'false');
  await trigger.dispatchEvent('pointerenter',{pointerType:'mouse'});assert.equal(await trigger.getAttribute('aria-expanded'),'true');
  const menu=page.locator('.nav-dropdown-menu').first();const rect=await menu.boundingBox();
  await group.dispatchEvent('pointermove',{pointerType:'mouse',clientX:rect.x+rect.width/2,clientY:rect.y-20});
  await group.dispatchEvent('pointerleave',{pointerType:'mouse',clientX:rect.x+rect.width/2,clientY:rect.y-19});
  await page.locator('body').dispatchEvent('pointermove',{pointerType:'mouse',clientX:rect.x+rect.width/2,clientY:rect.y-10});
  await page.clock.runFor(299);assert.equal(await trigger.getAttribute('aria-expanded'),'true');
  await page.clock.runFor(1);assert.equal(await trigger.getAttribute('aria-expanded'),'false');
  await trigger.dispatchEvent('pointerenter',{pointerType:'mouse'});
  await group.dispatchEvent('pointerleave',{pointerType:'mouse',clientX:rect.x+rect.width/2,clientY:rect.y-19});
  await page.locator('body').dispatchEvent('pointermove',{pointerType:'mouse',clientX:rect.x-100,clientY:rect.y-10});assert.equal(await trigger.getAttribute('aria-expanded'),'false');
  assert.equal(await page.locator('#nav-slide-pill').getAttribute('style'),pill);
  await trigger.dispatchEvent('pointerenter',{pointerType:'mouse'});
  await group.dispatchEvent('pointerleave',{pointerType:'mouse',clientX:rect.x+rect.width/2,clientY:rect.y-19});
  await menu.dispatchEvent('pointerenter',{pointerType:'mouse'});await page.clock.runFor(350);
  assert.equal(await trigger.getAttribute('aria-expanded'),'true');
  await page.keyboard.press('Escape');
  await page.locator('#pointer-example').uncheck();
  const second=page.locator('.nav-dropdown-trigger').nth(1);
  await second.focus();await page.keyboard.press('Enter');assert.equal(await second.getAttribute('aria-expanded'),'true');
  await page.keyboard.press('Tab');assert.equal(await page.locator('#kit-menu-documentos a').evaluate(el=>el===document.activeElement),true,await page.evaluate(()=>document.activeElement.outerHTML));
  await page.keyboard.press('Enter');assert.equal(await second.getAttribute('data-active'),'true');
  assert.equal(await second.getAttribute('aria-expanded'),'false');assert.equal(await second.evaluate(el=>el===document.activeElement),true);
  const selectedPill=await page.locator('#nav-slide-pill').getAttribute('style');
  await second.click();await page.keyboard.press('Escape');assert.equal(await page.locator('#nav-slide-pill').getAttribute('style'),selectedPill);
  await page.close();
});

test('navigation current submenu item keeps text size and never wraps',async()=>{
  const page=await pageAt('component_navigation');
  const second=page.locator('.nav-dropdown-trigger').nth(1);
  await second.click();
  const link=page.locator('#kit-menu-documentos a').first();
  const before=await link.evaluate(el=>({size:getComputedStyle(el).fontSize,height:el.getBoundingClientRect().height}));
  await link.click();
  await second.click();
  const after=await link.evaluate(el=>({size:getComputedStyle(el).fontSize,height:el.getBoundingClientRect().height,current:el.getAttribute('aria-current'),classes:el.className}));
  assert.equal(after.current,'page');
  assert.equal(after.size,before.size);
  assert.equal(after.size,'14px');
  assert.equal(after.height,before.height);
  assert.match(after.classes,/\bwhitespace-nowrap\b/);
  assert.doesNotMatch(after.classes,/\btext-label-md\b/);
  for(const cls of await page.locator('.nav-dropdown-menu').evaluateAll(els=>els.map(el=>el.className))) assert.match(cls,/\bmin-w-60\b.*\bw-max\b/);
  const sizes=await page.locator('.nav-subscreen-link').evaluateAll(els=>[...new Set(els.map(el=>getComputedStyle(el).fontSize))]);
  assert.deepEqual(sizes,['14px']);
  await page.close();
});
test('recipient input suggestions: click and keyboard become chips, Escape closes, no duplicates',async()=>{
  const page=await pageAt('component_recipient_input');
  const input=page.locator('#ds-demo'), list=page.locator('#ds-demo-list'), chips=page.locator('#ds-demo-chips .ds-chip');
  await input.click();await input.type('fin');
  assert.equal(await input.getAttribute('aria-expanded'),'true');
  assert.deepEqual(await list.locator('[role="option"]').allTextContents(),['financeiro@empresa.exemplo']);
  await list.locator('[role="option"]').first().dispatchEvent('mousedown');
  assert.deepEqual(await chips.locator('span').allTextContents(),['financeiro@empresa.exemplo']);
  assert.equal(await input.inputValue(),'');
  assert.equal(await page.evaluate(()=>document.activeElement.id),'ds-demo');
  await input.type('a');
  const options=await list.locator('[role="option"]').allTextContents();
  assert.ok(!options.includes('financeiro@empresa.exemplo'));
  await input.press('ArrowDown');await input.press('ArrowDown');
  assert.equal(await input.getAttribute('aria-activedescendant'),'ds-demo-1');
  await input.press('Enter');
  assert.equal(await chips.count(),2);
  assert.equal((await chips.nth(1).locator('span').textContent()),options[1]);
  await input.type('dir');await input.press('Escape');
  assert.equal(await list.isHidden(),true);
  assert.equal(await input.getAttribute('aria-expanded'),'false');
  records.push({recipientInput:{chips:await chips.count()}});
});
test('detail navigation: opening a row scrolls to the detail and paging returns to the list title, with focus',async()=>{
  for(const motion of ['reduce','no-preference']) {
    const page=await browser.newPage({viewport:{width:1280,height:700}});
    await page.route('**/*', route => route.request().url().startsWith(base) ? route.continue() : route.abort());
    await page.emulateMedia({reducedMotion:motion});
    await page.addInitScript(() => {
      window.tailwind = {}; window.__scrolls = [];
      const original = Element.prototype.scrollIntoView;
      Element.prototype.scrollIntoView = function (options) { window.__scrolls.push({id:this.id, options}); return original.call(this, {...options, behavior:'auto'}); };
    });
    page.on('pageerror', error => { records.push({page:'component_detail_navigation',error:error.message}); });
    await page.goto(`${base}/component_detail_navigation/code.html`);
    const behavior = motion==='reduce' ? 'auto' : 'smooth';
    const last = () => page.evaluate(() => window.__scrolls.at(-1));
    const top = id => page.evaluate(i => document.getElementById(i).getBoundingClientRect().top, id);
    // Abrir detalhe: a linha clicada fica longe do detalhe; a tela vai até ele e o título recebe o foco.
    await page.locator('#dn-linhas tr').nth(9).click();
    assert.deepEqual(await last(), {id:'dn-detalhe', options:{behavior, block:'start'}});
    assert.equal(await page.evaluate(() => document.activeElement.id), 'dn-detalhe-titulo');
    const detailTop = await top('dn-detalhe');
    assert.ok(detailTop >= 56 && detailTop < 700, `detalhe visível abaixo da barra fixa (${detailTop})`);
    // Trocar de página: o botão fica no rodapé; a tela volta ao título da lista (não ao topo da página) e ele recebe o foco.
    await page.locator('#dn-proxima').scrollIntoViewIfNeeded();
    await page.locator('#dn-proxima').click();
    assert.deepEqual(await last(), {id:'dn-lista', options:{behavior, block:'start'}});
    assert.equal(await page.evaluate(() => document.activeElement.id), 'dn-lista-titulo');
    assert.equal(await page.locator('#dn-pagina').textContent(), 'Página 2 de 3');
    const listTop = await top('dn-lista');
    assert.ok(listTop >= 56 && listTop <= 80, `lista logo abaixo da barra fixa (${listTop})`);
    assert.ok(await page.evaluate(() => window.scrollY) > 0, 'filtros acima continuam no lugar (não volta ao topo da página)');
    records.push({detailNavigation:{motion, detailTop, listTop}});
    await page.close();
  }
});
test('detail navigation Angular example compiles with strict templates and declares the injector',()=>{
  const modules=process.env.ANGULAR_NODE_MODULES;
  if(!modules) throw new Error('Set ANGULAR_NODE_MODULES to an existing Angular node_modules (no installation required).');
  const source=[...read('enterprise_b2b_design_system.md').matchAll(/```typescript\n([\s\S]*?)\n```/g)].map(m=>m[1]).find(b=>b.includes('export class ListaDetalheComponent '));
  assert.ok(source,'exemplo ListaDetalheComponent');
  assert.match(source,/private readonly injector = inject\(Injector\);/);
  assert.match(source,/\{ injector: this\.injector \}/);
  const dir=fs.mkdtempSync(path.join(evidence || '/tmp','ds-nav-angular-'));
  fs.symlinkSync(path.resolve(modules),path.join(dir,'node_modules'),'dir');
  fs.writeFileSync(path.join(dir,'ListaDetalheComponent.ts'),source);
  fs.writeFileSync(path.join(dir,'tsconfig.json'),JSON.stringify({compilerOptions:{target:'ES2022',module:'ESNext',moduleResolution:'bundler',lib:['ES2022','DOM'],experimentalDecorators:true,strict:true,skipLibCheck:true,noEmit:true},angularCompilerOptions:{strictTemplates:true},files:['ListaDetalheComponent.ts']}));
  execFileSync(process.execPath,[path.join(modules,'@angular/compiler-cli/bundles/src/bin/ngc.js'),'-p',path.join(dir,'tsconfig.json')],{stdio:'pipe'});
  fs.unlinkSync(path.join(dir,'node_modules'));
});
test('Angular examples compile with strict templates using existing toolchain',()=>{
  const modules=process.env.ANGULAR_NODE_MODULES;
  if(!modules) throw new Error('Set ANGULAR_NODE_MODULES to an existing Angular node_modules (no installation required).');
  const dir=fs.mkdtempSync(path.join(evidence || '/tmp','ds-r04-angular-'));
  fs.symlinkSync(path.resolve(modules),path.join(dir,'node_modules'),'dir');
  const blocks=[...read('componentes_angular_kit_completo.md').matchAll(/```ts\n([\s\S]*?)\n```/g)].map(m=>m[1]);
  const names=['TopNavComponent','LoadingExampleComponent','SearchModeExampleComponent'];
  const files=names.map(name=>{const source=blocks.find(b=>b.includes(`export class ${name} `));assert.ok(source,name);const file=name+'.ts';fs.writeFileSync(path.join(dir,file),source);return file;});
  fs.writeFileSync(path.join(dir,'tsconfig.json'),JSON.stringify({compilerOptions:{target:'ES2022',module:'ESNext',moduleResolution:'bundler',lib:['ES2022','DOM'],experimentalDecorators:true,strict:true,skipLibCheck:true,noEmit:true},angularCompilerOptions:{strictTemplates:true},files}));
  const ngc=path.join(modules,'@angular/compiler-cli/bundles/src/bin/ngc.js');
  execFileSync(process.execPath,[ngc,'-p',path.join(dir,'tsconfig.json')],{stdio:'pipe'});
  records.push({angular:JSON.parse(fs.readFileSync(path.join(modules,'@angular/core/package.json'))).version,strictTemplates:true,examples:names});
  // Keep generated source/config as evidence; remove only the toolchain symlink.
  fs.unlinkSync(path.join(dir,'node_modules'));
});

test('Angular loading behavior handles promises, cancellation, stale results and destruction',async()=>{
  const modules=process.env.ANGULAR_NODE_MODULES;
  const ts=require(path.join(modules,'typescript'));
  const source=[...read('componentes_angular_kit_completo.md').matchAll(/```ts\n([\s\S]*?)\n```/g)].find(m=>m[1].includes('export class LoadingExampleComponent '))[1];
  const js=ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,experimentalDecorators:true}}).outputText;
  const clock=fakeClock(),exports={};
  vm.runInNewContext(js,{exports,require:()=>({Component:()=>target=>target,Input:()=>()=>{},inject:()=>({markForCheck(){}}),ChangeDetectorRef:class {}}),AbortController,setTimeout:clock.schedule,clearTimeout:clock.cancel});
  const Demo=exports.LoadingExampleComponent;
  for(const outcome of ['success','empty','error']) {
    const demo=new Demo();let resolve,reject;demo.request=()=>new Promise((a,b)=>{resolve=a;reject=b;});const running=demo.load();clock.tick(1000);assert.equal(demo.visible,true);
    if(outcome==='error')reject(new Error('Simulated'));else resolve(outcome==='empty'?[]:['Example']);await running;
    assert.equal(demo.busy,false);assert.equal(demo.visible,false);assert.equal(clock.jobs.size,0);
    assert.match(demo.message,outcome==='error'?/possível/:outcome==='empty'?/Nenhum/:/concluído/);
  }
  const demo=new Demo();const operations=[];
  demo.request=signal=>new Promise(resolve=>operations.push({signal,resolve}));
  const first=demo.load();const second=demo.load();assert.equal(operations[0].signal.aborted,true);
  operations[0].resolve(['Stale']);await first;assert.equal(demo.items.length,0);
  operations[1].resolve(['Current']);await second;assert.deepEqual([...demo.items],['Current']);clock.tick(2000);assert.equal(demo.visible,false);
  const pending=demo.load();demo.ngOnDestroy();assert.equal(operations[2].signal.aborted,true);assert.equal(clock.jobs.size,0);operations[2].resolve(['Destroyed']);await pending;assert.equal(demo.items.length,0);
});
