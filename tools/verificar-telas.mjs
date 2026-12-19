#!/usr/bin/env node
/**
 * Verificador das telas: confere, em todos os templates de uma aplicação, as regras do Design System que dá para
 * conferir lendo o código. Hoje: "Ajuda em balão (❓)", "Notificação flutuante global" (erros) e "Paginação de listas".
 *
 * Uso, a partir da raiz da aplicação:
 *   node node_modules/winthor-design-system/tools/verificar-telas.mjs            (relatório: lista e não reprova)
 *   node node_modules/winthor-design-system/tools/verificar-telas.mjs --exigir   (reprova com código 1 se faltar algo)
 *   node .../verificar-telas.mjs -C <pasta da aplicação> [--exigir]
 *
 * A configuração fica em `design-system.verificacao.json` na raiz da aplicação; sem o arquivo, valem os padrões
 * abaixo. Sem dependências: lê os templates com um leitor próprio, que entende `<x />` e o controle de fluxo do Angular.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, dirname, join, relative } from 'node:path';

const DEFAULTS = {
  templates: 'src/app',
  ajuda: {
    componente: 'app-help',
    atributo: 'term',
    textos: 'src/app/core/help/help-texts.ts',
    indicadores: ['kpi-card'],
    maxCaracteres: 200,
  },
  notificacao: {
    alertasDeErro: ['eb-alert-danger', 'eb-alert-error'],
    funcaoDoMecanismo: 'errorSignal',
    chamadasDiretas: ['feedback.error(', 'feedback.warning('],
  },
  paginacao: {
    componente: 'app-pagination',
    isencao: 'data-sem-paginacao',
  },
};

// ---------- argumentos e configuração ----------
const args = process.argv.slice(2);
const exigir = args.includes('--exigir');
const cIndex = args.indexOf('-C');
const root = cIndex >= 0 ? args[cIndex + 1] : process.cwd();
const configPath = join(root, 'design-system.verificacao.json');
const custom = existsSync(configPath) ? JSON.parse(readFileSync(configPath, 'utf8')) : {};
const config = {
  templates: custom.templates ?? DEFAULTS.templates,
  ajuda: custom.ajuda === false ? false : { ...DEFAULTS.ajuda, ...(custom.ajuda ?? {}) },
  notificacao:
    custom.notificacao === false ? false : { ...DEFAULTS.notificacao, ...(custom.notificacao ?? {}) },
  paginacao:
    custom.paginacao === false ? false : { ...DEFAULTS.paginacao, ...(custom.paginacao ?? {}) },
};

// ---------- leitor de template ----------
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);

/** Árvore simples: { tag, attrs, children, parent, text, start, end }. */
export function parseTemplate(html) {
  const rootNode = { tag: '#root', attrs: {}, children: [], parent: null, start: 0, end: html.length };
  let current = rootNode;
  const token = /<!--[\s\S]*?-->|<\/([a-zA-Z][\w-]*)\s*>|<([a-zA-Z][\w-]*)((?:\s+[^\s=>/"']+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>"']+))?)*)\s*(\/?)>/g;
  let last = 0;
  let m;
  while ((m = token.exec(html))) {
    if (m.index > last) current.children.push({ tag: '#text', text: html.slice(last, m.index), parent: current });
    last = token.lastIndex;
    if (m[0].startsWith('<!--')) continue;
    if (m[1]) {
      const name = m[1].toLowerCase();
      let n = current;
      while (n && n.tag !== name) n = n.parent;
      if (n && n.parent) {
        for (let c = current; c !== n.parent; c = c.parent) c.end = token.lastIndex;
        current = n.parent;
      }
      continue;
    }
    const attrs = {};
    for (const a of (m[3] ?? '').matchAll(/([^\s=>/"']+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>"']+)))?/g))
      attrs[a[1]] = a[2] ?? a[3] ?? a[4] ?? '';
    const node = { tag: m[2].toLowerCase(), attrs, children: [], parent: current, start: m.index, end: token.lastIndex };
    current.children.push(node);
    if (!m[4] && !VOID.has(node.tag)) current = node;
  }
  if (last < html.length) current.children.push({ tag: '#text', text: html.slice(last), parent: current });
  return rootNode;
}

const elements = (node) => node.children.filter((c) => c.tag !== '#text');
function* walk(node) {
  for (const c of elements(node)) {
    yield c;
    yield* walk(c);
  }
}
const classes = (n) => (n.attrs?.class ?? '').split(/\s+/).filter(Boolean);
const hasClass = (n, c) => classes(n).includes(c);
const textOf = (n) =>
  n.tag === '#text' ? n.text : (n.children ?? []).map(textOf).join(' ');
const label = (n) => textOf(n).replace(/\s+/g, ' ').trim().slice(0, 70);
const closest = (n, test) => {
  for (let p = n; p && p.tag !== '#root'; p = p.parent) if (test(p)) return p;
  return null;
};
const contains = (n, tag) => [...walk(n)].some((c) => c.tag === tag);

// ---------- arquivos ----------
function files(dir, ext) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    if (e.isDirectory()) return e.name === 'node_modules' ? [] : files(p, ext);
    return e.name.endsWith(ext) && !e.name.endsWith('.spec' + ext) ? [p] : [];
  });
}
const base = join(root, config.templates);
const templates = [
  ...files(base, '.html').map((file) => {
    const html = readFileSync(file, 'utf8');
    return { file, rel: relative(root, file), html, tree: parseTemplate(html) };
  }),
  // Template escrito dentro do componente (`template: \`...\``): conferido do mesmo jeito.
  ...files(base, '.ts').flatMap((file) => {
    const src = readFileSync(file, 'utf8');
    return [...src.matchAll(/\btemplate:\s*`([\s\S]*?)`/g)].map((m) => ({
      file,
      rel: relative(root, file),
      html: m[1],
      tree: parseTemplate(m[1]),
      src,
    }));
  }),
];
/** Componente dono do template: o `.ts` da mesma pasta que aponta para ele em `templateUrl`. */
function componentOf(file) {
  const dir = dirname(file);
  const name = `'./${basename(file)}'`;
  return readdirSync(dir)
    .filter((f) => f.endsWith('.ts') && !f.endsWith('.spec.ts'))
    .map((f) => readFileSync(join(dir, f), 'utf8'))
    .find((src) => src.includes(name));
}

// ---------- regras ----------
const found = [];
const report = (regra, rel, msg) => found.push({ regra, rel, msg });

if (config.ajuda) {
  const a = config.ajuda;
  const hasHelp = (n) => !!n && [...walk(n)].some((c) => c.tag === a.componente);
  const header = (h2) => closest(h2, (p) => p.tag === 'header') ?? h2.parent;
  const interactive = (n) =>
    closest(n.parent, (p) =>
      ['button', 'a', 'select'].includes(p.tag) ||
      ['button', 'tab'].includes(p.attrs.role) ||
      Object.keys(p.attrs).some((k) => k === '(click)' || k.toLowerCase() === 'routerlink'),
    );
  const used = new Set();
  for (const t of templates) {
    for (const n of walk(t.tree)) {
      if (n.tag === 'h1' && hasClass(n, 'eb-page-title') && !hasHelp(n))
        report('ajuda', t.rel, `título da tela "${label(n)}" sem ❓`);
      if (n.tag === 'h2' && !hasHelp(header(n))) report('ajuda', t.rel, `bloco "${label(n)}" sem ❓`);
      if (n.tag === 'table') {
        const card = closest(n, (p) => hasClass(p, 'eb-card'));
        if (card && !contains(card, 'h2')) report('ajuda', t.rel, 'tabela em bloco sem título (o título leva o ❓)');
      }
      if (a.indicadores.some((c) => hasClass(n, c))) {
        const beside = elements(n.parent).some((s) => s.tag === a.componente);
        if (!hasHelp(n) && !beside) report('ajuda', t.rel, `indicador "${label(n)}" sem ❓`);
      }
      if (n.tag === a.componente) {
        const term = n.attrs[a.atributo];
        if (term) used.add(term);
        if (interactive(n)) report('ajuda', t.rel, `❓ "${term}" dentro de botão, link, aba ou card clicável`);
      }
    }
  }
  const textsFile = join(root, a.textos);
  if (!existsSync(textsFile)) report('ajuda', a.textos, 'arquivo de textos do ❓ não encontrado');
  else {
    const src = readFileSync(textsFile, 'utf8');
    const entries = [
      ...src.matchAll(/^\s*(\w+):\s*\{\s*termo:\s*(['"])((?:\\.|(?!\2).)*)\2,\s*texto:\s*(['"])((?:\\.|(?!\4)[\s\S])*?)\4,?\s*\}/gm),
    ].map((m) => ({ key: m[1], termo: m[3], texto: m[5].replace(/\s+/g, ' ') }));
    const keys = new Set(entries.map((e) => e.key));
    for (const term of used) if (!keys.has(term)) report('ajuda', a.textos, `❓ "${term}" usa um texto que não existe`);
    for (const e of entries) {
      const both = `${e.termo} ${e.texto}`;
      if (!used.has(e.key)) report('ajuda', a.textos, `texto "${e.key}" sem uso em nenhuma tela`);
      if (e.texto.length > a.maxCaracteres) report('ajuda', a.textos, `"${e.key}" com mais de ${a.maxCaracteres} caracteres`);
      if (!/[.!?]$/.test(e.texto.trim())) report('ajuda', a.textos, `"${e.key}" não termina com ponto`);
      if (/\bPC[A-Z]{3,}\b/.test(both)) report('ajuda', a.textos, `"${e.key}" mostra nome de tabela do banco`);
      else if (/\b[A-Z]{5,}\b/.test(both)) report('ajuda', a.textos, `"${e.key}" mostra nome técnico em maiúsculas`);
      if (/\bQ-\d{3}\b|regra candidata|\bCANDIDATO\b/i.test(both)) report('ajuda', a.textos, `"${e.key}" cita questão em aberto`);
    }
  }
}

if (config.notificacao) {
  const nconf = config.notificacao;
  for (const t of templates) {
    const alerts = [...walk(t.tree)].filter((n) => nconf.alertasDeErro.some((c) => hasClass(n, c)));
    if (!alerts.length) continue;
    const src = t.src ?? componentOf(t.file) ?? '';
    /** Sem o mecanismo, cada ponto que grava a mensagem precisa chamar a notificação logo ao lado. */
    const notifiedAtEverySet = (signal) => {
      const sets = [...src.matchAll(new RegExp(`\\.${signal}\\.set\\(\\s*(?!null\\s*\\)|''\\s*\\))`, 'g'))];
      return sets.length > 0 && sets.every((m) => {
        const around = src.slice(Math.max(0, m.index - 300), m.index + 300);
        return nconf.chamadasDiretas.some((c) => around.includes(c));
      });
    };
    for (const n of alerts) {
      const inner = t.html.slice(n.start, n.end);
      let signal = /\{\{\s*(?:[\w.]+\.)?(\w+)\(\)\s*\}\}/.exec(inner)?.[1];
      if (!signal) {
        const alias = /\{\{\s*(\w+)\s*\}\}/.exec(inner)?.[1];
        const before = t.html.slice(0, n.start);
        const ifs = alias ? [...before.matchAll(new RegExp(`@(?:else\\s+)?if\\s*\\(\\s*(?:[\\w.]+\\.)?(\\w+)\\(\\)\\s*;\\s*as\\s+${alias}\\s*\\)`, 'g'))] : [];
        signal = ifs.at(-1)?.[1];
      }
      if (!signal) continue; // texto fixo: não é mensagem de erro vinda da consulta
      const mechanism = new RegExp(`\\b${signal}\\s*(?::[^=]+)?=\\s*${nconf.funcaoDoMecanismo}\\b`).test(src);
      if (!mechanism && !notifiedAtEverySet(signal))
        report('notificacao', t.rel, `erro "${signal}" aparece na tela sem a notificação flutuante (use ${nconf.funcaoDoMecanismo})`);
    }
  }
}

if (config.paginacao) {
  const p = config.paginacao;
  for (const t of templates) {
    for (const n of walk(t.tree)) {
      if (n.tag !== 'table') continue;
      const body = elements(n).find((c) => c.tag === 'tbody');
      // Lista que cresce com os dados: o corpo da tabela é montado por um @for.
      if (!body || !/@for\s*\(/.test(t.html.slice(body.start, body.end))) continue;
      const exempt = closest(n, (q) => p.isencao in q.attrs);
      if (exempt) {
        if (!exempt.attrs[p.isencao].trim())
          report('paginacao', t.rel, `tabela "${label(n)}" isenta sem dizer o motivo em ${p.isencao}`);
        continue;
      }
      const box = closest(n, (q) => hasClass(q, 'eb-card')) ?? t.tree;
      if (!contains(box, p.componente))
        report('paginacao', t.rel, `lista "${label(elements(n).find((c) => c.tag === 'thead') ?? n)}" sem paginação (${p.componente}) no bloco`);
    }
  }
}

// ---------- saída ----------
const titles = {
  ajuda: 'Ajuda em balão (❓)',
  notificacao: 'Notificação flutuante (erros)',
  paginacao: 'Paginação de listas',
};
console.log(`Verificador das telas do Design System — ${templates.length} templates em ${config.templates}`);
for (const regra of Object.keys(titles)) {
  if (!config[regra]) {
    console.log(`\n${titles[regra]}: desligada na configuração`);
    continue;
  }
  const list = found.filter((f) => f.regra === regra);
  console.log(`\n${titles[regra]}: ${list.length ? list.length + ' ponto(s) fora da regra' : 'OK'}`);
  for (const f of list) console.log(`  - ${f.rel}: ${f.msg}`);
}
if (found.length && exigir) {
  console.log(`\nReprovado: ${found.length} ponto(s) fora das regras (modo --exigir).`);
  process.exit(1);
}
if (found.length) console.log(`\nModo relatório: ${found.length} ponto(s) listados, sem reprovar. Use --exigir no CI quando o projeto estiver adequado.`);
