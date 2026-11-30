# Changelog — WinThor Design System

## [1.1.0] — 2026-11-30

### Adicionado
- `styles/enterprise-b2b.scss`: tokens, base e classes `eb-*`, copiados do `src/styles.scss` do
  `winthor-cash-flow-web` (commit `64a19a1`), implementação de referência da v1.0.0.
- `package.json` para instalar os estilos por versão (`npm install github:CleilsonAndrade/winthor-design-system#v1.1.0`);
  o pacote instalado contém só `styles/`, `README.md` e `package.json`.

### Validação
- Pacote gerado com `npm pack`, instalado num projeto de teste e compilado com Sass 1.97.3 via
  `@use 'winthor-design-system/styles/enterprise-b2b'`: CSS idêntico, byte a byte, ao do Fluxo de Caixa.

Nenhuma regra ou protótipo da v1.0.0 mudou.

## [1.0.0] — 2026-11-30

Primeira versão versionada, a partir do pacote exportado do Stitch e dos ajustes homologados no login do Portal de
Importação contra o Fluxo de Caixa.

### Regras
- Fonte-raiz obrigatória de 16px (`html`), com texto em 14px (`body`).
- Login: ícone da marca em 18px, 4px abaixo do eyebrow, rótulos `label-lg`, placeholders `Usuário`/`Senha`, botão
  `Entrar` de 48px sem ícone e com texto em peso 700.
- Erro de acesso no card e na notificação flutuante.
- Notificação flutuante no canto superior direito, deslizando pela direita; erro com ícone `cancel`; 5s para sucesso e
  10s para erro e aviso.
- Título da aba no formato `<Página> | <Nome do sistema>`.
- Favicon SVG com as iniciais do sistema em branco sobre `#214F78`.

### Sanitização do pacote do Stitch
- Removidas as telas de aplicações específicas (portal comercial, portal de importação, conferência cadastral,
  consulta financeira, documentos e anexos, prévia de alerta e e-mail) e a especificação `portal_comercial_stitch.md`.
- Fotos reais de produto embutidas (≈1 MB cada) trocadas por um marcador SVG neutro.
- Códigos, nomes, EAN e descrições de produtos do cadastro trocados por dados de exemplo.
- Links internos corrigidos para os arquivos que permaneceram.
