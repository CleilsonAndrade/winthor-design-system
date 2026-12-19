// Testes do verificador das telas (tools/verificar-telas.mjs), com aplicações fictícias montadas em pasta temporária.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {spawnSync} = require('node:child_process');

const TOOL = path.join(__dirname, '..', 'tools', 'verificar-telas.mjs');

const TEXTS = `export const HELP = {
  telaExemplo: {
    termo: 'Tela de exemplo',
    texto: 'Mostra os pedidos do período.',
  },
  blocoLista: {
    termo: 'Lista',
    texto: 'Um pedido por linha. Clique num pedido para ver o detalhe.',
  },
  indicadorTotal: {
    termo: 'Total',
    texto: 'Soma dos pedidos do período.',
  },
} as const;
`;

const GOOD_HTML = `<h1 class="eb-page-title">Pedidos <app-help term="telaExemplo" /></h1>
<div class="cards">
  <div class="wrap">
    <button type="button" class="kpi-card" (click)="filtrar()"><span class="kpi-title">Total</span></button>
    <app-help term="indicadorTotal" />
  </div>
</div>
<section class="eb-card">
  <header class="eb-card-header"><div><h2 class="eb-card-title">Lista <app-help term="blocoLista" /></h2></div></header>
  <table><tr><td>1</td></tr></table>
</section>
@if (loading()) {
  <p>Carregando</p>
} @else if (error(); as msg) {
  <div class="eb-alert eb-alert-danger" role="alert"><div>{{ msg }}</div></div>
}
`;

const GOOD_TS = `import { Component } from '@angular/core';
@Component({ selector: 'app-pedidos', templateUrl: './pedidos.html' })
export class Pedidos {
  readonly error = errorSignal<string | null>(null);
}
`;

function app(files, config) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'verificar-telas-'));
  const all = {
    'src/app/core/help/help-texts.ts': TEXTS,
    'src/app/pedidos/pedidos.html': GOOD_HTML,
    'src/app/pedidos/pedidos.ts': GOOD_TS,
    ...files,
  };
  for (const [rel, content] of Object.entries(all)) {
    fs.mkdirSync(path.dirname(path.join(dir, rel)), {recursive: true});
    fs.writeFileSync(path.join(dir, rel), content);
  }
  if (config) fs.writeFileSync(path.join(dir, 'design-system.verificacao.json'), JSON.stringify(config));
  return dir;
}

function run(dir, ...flags) {
  const r = spawnSync(process.execPath, [TOOL, '-C', dir, ...flags], {encoding: 'utf8'});
  return {code: r.status, out: r.stdout + r.stderr};
}

test('tela dentro das regras passa nas duas verificações, inclusive no modo exigir', () => {
  const r = run(app({}), '--exigir');
  assert.equal(r.code, 0, r.out);
  assert.match(r.out, /Ajuda em balão \(❓\): OK/);
  assert.match(r.out, /Notificação flutuante \(erros\): OK/);
});

test('falta de ❓ no título, no bloco e no indicador, e texto sem uso, aparecem; o modo exigir reprova', () => {
  const html = GOOD_HTML.replace(' <app-help term="telaExemplo" />', '')
    .replace(' <app-help term="blocoLista" />', '')
    .replace('    <app-help term="indicadorTotal" />\n', '');
  const dir = app({'src/app/pedidos/pedidos.html': html});
  const report = run(dir);
  assert.equal(report.code, 0, 'modo relatório não reprova');
  const r = run(dir, '--exigir');
  assert.equal(r.code, 1);
  assert.match(r.out, /título da tela "Pedidos" sem ❓/);
  assert.match(r.out, /bloco "Lista" sem ❓/);
  assert.match(r.out, /indicador "Total" sem ❓/);
  assert.match(r.out, /texto "telaExemplo" sem uso/);
});

test('❓ dentro de botão e tabela em bloco sem título são apontados', () => {
  const html = GOOD_HTML.replace(
    '<span class="kpi-title">Total</span></button>\n    <app-help term="indicadorTotal" />',
    '<span class="kpi-title">Total <app-help term="indicadorTotal" /></span></button>',
  ).replace(/<header[\s\S]*?<\/header>/, '');
  const r = run(app({'src/app/pedidos/pedidos.html': html}), '--exigir');
  assert.equal(r.code, 1);
  assert.match(r.out, /❓ "indicadorTotal" dentro de botão/);
  assert.match(r.out, /tabela em bloco sem título/);
});

test('texto longo, sem ponto, com nome técnico ou questão em aberto é apontado', () => {
  const texts = TEXTS.replace("'Mostra os pedidos do período.'", `'${'x'.repeat(201)}.'`)
    .replace("'Soma dos pedidos do período.'", "'Soma da tabela PCPEDC, regra candidata Q-012'");
  const r = run(app({'src/app/core/help/help-texts.ts': texts}), '--exigir');
  assert.equal(r.code, 1);
  assert.match(r.out, /"telaExemplo" com mais de 200 caracteres/);
  assert.match(r.out, /"indicadorTotal" não termina com ponto/);
  assert.match(r.out, /"indicadorTotal" mostra nome de tabela do banco/);
  assert.match(r.out, /"indicadorTotal" cita questão em aberto/);
});

test('erro na tela sem o mecanismo único é apontado; com a notificação junto de cada gravação, passa', () => {
  const plain = GOOD_TS.replace('errorSignal<string | null>(null)', 'signal<string | null>(null)');
  const bad = run(app({'src/app/pedidos/pedidos.ts': plain}), '--exigir');
  assert.equal(bad.code, 1);
  assert.match(bad.out, /erro "error" aparece na tela sem a notificação flutuante/);

  const direct = plain.replace(
    '}\n',
    '  falhou(m: string) {\n    this.error.set(m);\n    this.feedback.error(m);\n  }\n}\n',
  );
  const ok = run(app({'src/app/pedidos/pedidos.ts': direct}), '--exigir');
  assert.equal(ok.code, 0, ok.out);
});

test('a configuração do projeto troca nomes e pode desligar uma regra', () => {
  const html = GOOD_HTML.replaceAll('app-help', 'x-ajuda');
  const r = run(app({'src/app/pedidos/pedidos.html': html}, {ajuda: {componente: 'x-ajuda'}, notificacao: false}), '--exigir');
  assert.equal(r.code, 0, r.out);
  assert.match(r.out, /Notificação flutuante \(erros\): desligada/);
});

test('template escrito dentro do componente também é conferido, nas duas regras', () => {
  const inline = `import { Component } from '@angular/core';
@Component({
  selector: 'app-aba',
  template: \`<section class="eb-card"><header><h2 class="eb-card-title">Aba sem ajuda</h2></header>
    @if (error()) { <div class="eb-alert eb-alert-danger">{{ error() }}</div> }</section>\`,
})
export class Aba {
  readonly error = signal<string | null>(null);
}
`;
  const r = run(app({'src/app/pedidos/aba.ts': inline}), '--exigir');
  assert.equal(r.code, 1);
  assert.match(r.out, /aba\.ts: bloco "Aba sem ajuda" sem ❓/);
  assert.match(r.out, /aba\.ts: erro "error" aparece na tela sem a notificação flutuante/);
});

test('paginação: lista montada por @for precisa da paginação no bloco ou de isenção com motivo', () => {
  const card = (attrs, extra = '') => `<section class="eb-card"><header><h2>Pedidos <app-help term="t" /></h2></header>
    <table${attrs}><thead><tr><th>Pedido</th></tr></thead><tbody>@for (p of itens(); track p.id) {<tr><td>{{ p.id }}</td></tr>}</tbody></table>${extra}</section>`;
  const helpTexts = "export const HELP = {\n  t: { termo: 'T', texto: 'Texto.' },\n} as const;\n";
  const files = (html) => ({ 'src/app/core/help/help-texts.ts': helpTexts, 'src/app/pedidos/pedidos.html': html });
  let r = run(app(files(card(''))), '--exigir');
  assert.equal(r.code, 1);
  assert.match(r.out, /lista "Pedido" sem paginação/);
  r = run(app(files(card('', '<app-pagination />'))), '--exigir');
  assert.doesNotMatch(r.out, /sem paginação/);
  r = run(app(files(card(' data-sem-paginacao="uma linha por banco"'))), '--exigir');
  assert.doesNotMatch(r.out, /Paginação de listas: \d/);
  r = run(app(files(card(' data-sem-paginacao=""'))), '--exigir');
  assert.match(r.out, /isenta sem dizer o motivo/);
});

