# WinThor Design System (Enterprise B2B)

Fonte única do design system das aplicações web WinThor: regras, tokens e protótipos de componentes.
Versionado por tags (`vMAIOR.MENOR.CORREÇÃO`), com histórico em [CHANGELOG.md](CHANGELOG.md).

## Conteúdo

| Arquivo / pasta | O que é |
|---|---|
| [enterprise_b2b_design_system.md](enterprise_b2b_design_system.md) | Especificação principal: cores, tipografia, layout, regras de tela e de linguagem. Entrada para o Stitch. |
| [guia_backend_ia_enterprise_b2b.md](guia_backend_ia_enterprise_b2b.md) | Guia para quem constrói as telas em Angular com apoio de IA. |
| [componente_angular_alert.md](componente_angular_alert.md) | Alertas e notificação flutuante em Angular. |
| [componentes_angular_kit_completo.md](componentes_angular_kit_completo.md) | Demais componentes em Angular. |
| `component_<nome>/code.html` | Protótipo HTML de cada componente (alert, badge, button, card, input_field, navigation, pagination, rich_text_editor, table, upload_photos). |
| `login/code.html` | Protótipo da tela de login padrão. |
| `styles/enterprise-b2b.scss` | Implementação em SCSS: tokens (`:root`), base (fonte-raiz 16px, campos, ícones) e classes `eb-*`. É o único conteúdo instalado nas aplicações. |
| `package.json` | Permite instalar os estilos por versão. |

Telas de aplicações específicas (portal comercial, portal de importação etc.) não ficam aqui: pertencem ao repositório
de cada aplicação.

## Como usar os estilos numa aplicação Angular

1. Instalar a versão desejada:
   ```bash
   npm install github:CleilsonAndrade/winthor-design-system#v1.1.0
   ```
2. No `src/styles.scss` da aplicação, trocar a cópia local dos tokens e classes `eb-*` por:
   ```scss
   @use 'winthor-design-system/styles/enterprise-b2b';
   ```
   Estilos específicos da aplicação continuam no próprio `styles.scss`, abaixo dessa linha.
3. Manter no `index.html` as fontes Inter e Material Symbols Outlined (o pacote não as carrega).

Como o repositório é privado, quem instala precisa ter acesso de leitura a ele. No GitHub Actions da aplicação, o
`GITHUB_TOKEN` padrão não lê outro repositório privado: configure um token ou deploy key somente leitura antes de
adotar o pacote numa aplicação com CI.

## Como versionar uma mudança

1. Branch temporária neste repositório.
2. Alterar juntos a regra (`.md`), o protótipo (`code.html`) e os estilos (`styles/`) afetados.
3. Conferir o protótipo no navegador.
4. Atualizar `version` no `package.json`, promover para `master`, registrar no `CHANGELOG.md` e criar a tag:
   - **correção** (`1.0.1`): ajuste sem mudança visual intencional;
   - **menor** (`1.1.0`): componente ou regra nova, nada existente muda;
   - **maior** (`2.0.0`): muda algo que as aplicações já usam (posição, tamanho, classe, fonte-raiz).

Quando o Stitch gerar uma nova versão da pasta, copie o conteúdo para uma branch e revise o `git diff` antes de aprovar.

## Aplicações e versão adotada

| Aplicação | Versão do design system | Observação |
|---|---|---|
| winthor-cash-flow-web | referência da v1.0.0 | login, notificação, favicon e títulos de aba |
| winthor-import-management-web | alinhada à v1.0.0 | alinhamento concluído em 2026-11-30 |
