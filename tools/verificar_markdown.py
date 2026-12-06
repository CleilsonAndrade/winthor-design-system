#!/usr/bin/env python3
"""Verifica quebras de linha manuais em Markdown (regra "Formato do Markdown" do WORKING_RULES.md).

Casos:
  A) bloco para copiar (```text ou sem linguagem) com frase cortada e continuada na linha de baixo;
  B) linha "**Campo:** valor" logo abaixo de outra linha de texto: o GitHub junta as duas numa linha só;
  C) parágrafo ou item de lista quebrado no meio da frase.

Uso:
  verificar-markdown.py [pasta ou arquivo ...]        verifica; sai com 1 se encontrar casos
  verificar-markdown.py --fix [pasta ou arquivo ...]  corrige: junta as linhas (A, C) e separa os campos (B)

Fonte oficial: ai-development-sync/scripts/verificar-markdown.py (copiar para tools/ do repositório que usar no CI).
"""
import re
import sys
from pathlib import Path

COPY = {'', 'text', 'txt', 'prompt'}
BLOCK_START = re.compile(r'^\s*([-*+]\s|\d+[.)]\s|#|>|\||<|!\[|\[[^\]]+\]:\s|```|~~~|---|===|\$\$)')
PREV_STOP = re.compile(r'^\s*(\||#|<|```|~~~|---|===|\[[^\]]+\]:\s)')
FIELD = re.compile(r'^\*\*[^*]{1,40}:\*\*')
FENCE = re.compile(r'^\s*(```|~~~)\s*([\w+-]*)')
SKIP = {'node_modules', '.git', 'dist', '.angular', 'coverage', 'venv', '.venv', 'virtual', 'site-packages'}


def process(text):
    """Devolve (achados, texto corrigido). Achado = (linha, caso, trecho)."""
    lines = text.split('\n')
    out, found = [], []
    fence = None
    front = lines[:1] == ['---']
    for n, line in enumerate(lines, 1):
        st = line.strip()
        prev_raw = out[-1] if out else ''
        prev = prev_raw.strip()
        if front:
            out.append(line)
            if n > 1 and st == '---':
                front = False
            continue
        m = FENCE.match(line)
        if m:
            fence = None if fence is not None else m.group(2).lower()
            out.append(line)
            continue
        if fence is not None:
            if (fence in COPY and len(prev) >= 40 and st and not re.search(r'[.:;!?)\]}>"\'`]$', prev)
                    and re.match(r'^[a-zà-ú(]', st) and not FENCE.match(prev_raw)
                    and '  ' not in prev and '  ' not in st):  # colunas alinhadas (árvore, tabela em texto) ficam como estão
                found.append((n, 'A', f'{prev[-40:]} ⏎ {st[:30]}'))
                out[-1] = prev_raw.rstrip() + ' ' + st
                continue
            out.append(line)
            continue
        if (not st or not prev or prev_raw.endswith('  ') or prev.endswith('\\') or st.startswith('<br')
                or PREV_STOP.match(prev_raw)):
            out.append(line)
            continue
        if FIELD.match(st):
            found.append((n, 'B', f'{prev[:40]} ⏎ {st[:30]}'))
            out.extend(['', line])
            continue
        if BLOCK_START.match(line):
            out.append(line)
            continue
        found.append((n, 'C', f'{prev[-40:]} ⏎ {st[:30]}'))
        out[-1] = prev_raw.rstrip() + ' ' + st
    return found, '\n'.join(out)


def files(args):
    for a in args or ['.']:
        p = Path(a)
        if p.is_file():
            yield p
        else:
            for f in sorted(p.rglob('*.md')):
                if not SKIP.intersection(f.parts):
                    yield f


def main():
    args = sys.argv[1:]
    fix = '--fix' in args
    args = [a for a in args if a != '--fix']
    total = 0
    for f in files(args):
        text = f.read_text(encoding='utf-8')
        found, fixed = process(text)
        if not found:
            continue
        total += len(found)
        if fix:
            f.write_text(fixed, encoding='utf-8')
            print(f'{f}: {len(found)} corrigidos')
        else:
            for n, case, ex in found[:5]:
                print(f'{f}:{n}: caso {case}: {ex}')
            if len(found) > 5:
                print(f'{f}: ... mais {len(found) - 5}')
    if total and not fix:
        print(f'\n{total} quebras manuais. Corrija com: python3 verificar-markdown.py --fix <pasta>')
        print('Regra: um parágrafo = uma linha; no bloco de copiar, uma linha = uma instrução completa;')
        print('campos **Campo:** em sequência separados por linha em branco ou em lista.')
        return 1
    if not total:
        print('OK: nenhuma quebra manual encontrada')
    return 0


if __name__ == '__main__':
    sys.exit(main())
