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

Telas de aplicações específicas (portal comercial, portal de importação etc.) não ficam aqui: pertencem ao repositório
de cada aplicação.

## Como versionar uma mudança

1. Branch temporária neste repositório.
2. Alterar juntos a regra (`.md`) e o protótipo (`code.html`) afetados.
3. Conferir o protótipo no navegador.
4. Promover para `master`, registrar no `CHANGELOG.md` e criar a tag:
   - **correção** (`1.0.1`): ajuste sem mudança visual intencional;
   - **menor** (`1.1.0`): componente ou regra nova, nada existente muda;
   - **maior** (`2.0.0`): muda algo que as aplicações já usam (posição, tamanho, classe, fonte-raiz).

Quando o Stitch gerar uma nova versão da pasta, copie o conteúdo para uma branch e revise o `git diff` antes de aprovar.

## Aplicações e versão adotada

| Aplicação | Versão do design system | Observação |
|---|---|---|
| winthor-cash-flow-web | referência da v1.0.0 | login, notificação, favicon e títulos de aba |
| winthor-import-management-web | alinhada à v1.0.0 | alinhamento concluído em 2026-11-30 |
