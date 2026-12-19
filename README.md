# WinThor Design System (Enterprise B2B)

Fonte única do design system das aplicações web WinThor: regras, tokens e protótipos de componentes. Versionado por tags (`vMAIOR.MENOR.CORREÇÃO`), com histórico em [CHANGELOG.md](CHANGELOG.md).

## Conteúdo

| Arquivo / pasta | O que é |
|---|---|
| [enterprise_b2b_design_system.md](enterprise_b2b_design_system.md) | Especificação principal: cores, tipografia, layout, regras de tela e de linguagem. Entrada para o Stitch. |
| [GLOSSARIO.md](GLOSSARIO.md) | Explica os termos específicos usados nas regras do produto. |
| [QUESTOES_EM_ABERTO.md](QUESTOES_EM_ABERTO.md) | Registra verificações e regras que ainda precisam de confirmação. |
| [FRENTES_DE_EVOLUCAO.md](FRENTES_DE_EVOLUCAO.md) | Acompanha a adoção dos padrões novos. |
| [Tutorial guiado](enterprise_b2b_design_system.md#tutorial-guiado) | Contrato visual e protótipo do balão de tutorial. |
| [guia_backend_ia_enterprise_b2b.md](guia_backend_ia_enterprise_b2b.md) | Guia para quem constrói as telas em Angular com apoio de IA. |
| [componente_angular_alert.md](componente_angular_alert.md) | Alertas e notificação flutuante em Angular. |
| [componentes_angular_kit_completo.md](componentes_angular_kit_completo.md) | Demais componentes em Angular. |
| `component_<nome>/code.html` | Protótipo HTML de cada componente (alert, badge, button, card, detail_navigation, input_field, navigation, pagination, loading, recipient_input, rich_text_editor, table, upload_photos). |
| `login/code.html` | Protótipo da tela de login padrão. |
| `styles/enterprise-b2b.scss` | Implementação em SCSS: tokens (`:root`), base (fonte-raiz 16px, campos, ícones) e classes `eb-*`. É o conteúdo funcional instalado nas aplicações. |
| `package.json` | Permite instalar os estilos por versão. |

Telas de aplicações específicas (portal comercial, portal de importação etc.) não ficam aqui: pertencem ao repositório de cada aplicação.

## Como usar os estilos numa aplicação Angular

1. Instalar a versão desejada:
   ```bash
   npm install github:CleilsonAndrade/winthor-design-system#v2.5.0
   ```
2. No `src/styles.scss` da aplicação, trocar a cópia local dos tokens e classes `eb-*` por:
   ```scss
   @use 'winthor-design-system/styles/enterprise-b2b';
   ```
   Estilos específicos da aplicação continuam no próprio `styles.scss`, abaixo dessa linha.
3. Manter no `index.html` as fontes Inter e Material Symbols Outlined (o pacote não as carrega).

O repositório é público: a instalação funciona no ambiente local e no GitHub Actions das aplicações sem token adicional. Por isso, nunca inclua aqui nomes de empresa, fotos reais, dados de cadastro, credenciais ou caminhos internos; use apenas dados fictícios.

## Como versionar uma mudança

1. Branch temporária neste repositório.
2. Alterar juntos a regra (`.md`), o protótipo (`code.html`) e os estilos (`styles/`) afetados.
3. Conferir o protótipo no navegador.
4. Atualizar `version` no `package.json`, promover para `master`, registrar no `CHANGELOG.md` e criar a tag:
   - **correção** (`1.0.1`): ajuste sem mudança visual intencional;
   - **menor** (`1.1.0`): componente ou regra nova, nada existente muda;
   - **maior** (`2.0.0`): muda algo que as aplicações já usam (posição, tamanho, classe, fonte-raiz).

Quando o Stitch gerar uma nova versão da pasta, copie o conteúdo para uma branch e revise o `git diff` antes de aprovar.

## Verificador das telas

O pacote traz `tools/verificar-telas.mjs`, que lê todos os templates da aplicação (arquivos `.html` e o `template:` escrito dentro dos componentes) e confere as regras que dá para conferir no código: a [ajuda em balão (❓)](enterprise_b2b_design_system.md#ajuda-em-balão-), a [notificação de erros](enterprise_b2b_design_system.md#notificação-flutuante-global) e a paginação de toda lista que cresce com os dados. Não precisa de nenhuma dependência além do Node.

```bash
# relatório: lista o que está fora da regra e não reprova
node node_modules/winthor-design-system/tools/verificar-telas.mjs
# no CI, depois que a aplicação estiver adequada: reprova com código 1
node node_modules/winthor-design-system/tools/verificar-telas.mjs --exigir
```

Projeto que ainda não segue as regras começa no modo relatório e passa a `--exigir` quando for adequado. Os nomes que mudam de uma aplicação para outra ficam em `design-system.verificacao.json`, na raiz da aplicação (todos opcionais; os valores abaixo são os padrões):

```json
{
  "templates": "src/app",
  "ajuda": {
    "componente": "app-help",
    "atributo": "term",
    "textos": "src/app/core/help/help-texts.ts",
    "indicadores": ["kpi-card"],
    "maxCaracteres": 200
  },
  "notificacao": {
    "alertasDeErro": ["eb-alert-danger", "eb-alert-error"],
    "funcaoDoMecanismo": "errorSignal",
    "chamadasDiretas": ["feedback.error(", "feedback.warning("]
  },
  "paginacao": {
    "componente": "app-pagination",
    "isencao": "data-sem-paginacao"
  }
}
```

Para desligar uma regra que a aplicação ainda não adotou, use `"ajuda": false`, `"notificacao": false` ou `"paginacao": false`. A paginação vale para toda tabela cujo corpo é montado por `@for`: o componente de paginação precisa estar no mesmo bloco (`.eb-card`), ou a tabela (ou um contêiner dela) leva `data-sem-paginacao="motivo"`; isenção sem motivo reprova. A notificação é conferida por aproximação: o erro mostrado numa caixa de alerta de erro precisa vir de um sinal criado pelo mecanismo único, ou cada ponto que grava a mensagem precisa chamar a notificação logo ao lado.

## Aplicações e versão adotada

| Aplicação | Versão do design system | Observação |
|---|---|---|
| winthor-cash-flow-web | v2.5.0 | Base de estilos instalada; ajustes próprios do portal ficam na aplicação. Verificador das telas em modo `--exigir` no CI desde 19/12/2026. |
| winthor-import-management-web | alinhada à v1.0.0 | alinhamento concluído em 2026-11-30 |


## Versão 1.2.0

Versão aprovada tecnicamente e no aceite visual humano após DS-R05.2, em 2026-12-05. Instale pela tag imutável `v1.2.0`, preservando o import existente. A distribuição continua restrita a `styles/enterprise-b2b.scss`, `README.md` e `package.json`. Protótipos e testes ficam no Git; o pacote não fornece componentes Angular compilados.

| Classe nova | Uso |
|---|---|
| `.eb-semantic-light` | Texto escuro em superfície semântica clara, por opção explícita e localizada. |
| `.eb-skeleton` | Bloco decorativo de carregamento, com movimento reduzido respeitado. |
| `.eb-skeleton-table` | Composição com `.eb-table-wrap` e `.eb-table`. |
| `.eb-skeleton-card` | Composição com `.eb-card`. |
| `.eb-spinner` | Indicador para conteúdo de estrutura desconhecida. |
| `.eb-card-kpi` | Composição de card com hierarquia de indicador principal. |
| `.eb-kpi-value` | Valor principal tabular, sem modificar `.eb-total-value`. |
| `.eb-kpi-support` | Meta ou complemento em nível visual secundário. |
| `.eb-checkbox` | Label com checkbox nativo, alvo mínimo de 24×24 px e foco visível. |

Veja o [mapeamento entre identificadores Stitch e classes reais](enterprise_b2b_design_system.md#contratos-de-implementação--v120). [Carregamento](component_loading/code.html) demonstra atraso de 1 s, cancelamento e finalização em sucesso, erro e vazio. [Navegação](component_navigation/code.html) conserva clique como padrão e oferece Safe Triangle opcional por ponteiro.

As composições de pesquisa exclusiva, ações de formulário e labels reutilizam classes existentes. O grid horizontal de pesquisa e as larguras mínimas de tabelas são locais aos exemplos, sem redefinir os contratos dos consumidores. A seta dos selects também pertence à composição dos exemplos: **a classe global `.eb-select` não recebeu seta nem alteração de padding**. Não há mecanismo global de Dark Mode, serviço global de carregamento ou nova dependência obrigatória.

Protótipos anteriores usam Tailwind via CDN e conservam suas configurações. O pacote SCSS não fornece esses utilitários e não exige Tailwind. Para os exemplos novos, compile `styles/enterprise-b2b.scss` como `styles/enterprise-b2b.css` em uma **cópia temporária** do repositório e sirva essa cópia por HTTP. CSS gerado não deve ser versionado. Fontes continuam sob responsabilidade da aplicação.

### Verificação local reproduzível

Sem dependências permanentes: use instalações já disponíveis de Sass e Playwright. `SASS_MODULE` aponta para o módulo Sass; `NODE_PATH` permite localizar Playwright; `ANGULAR_NODE_MODULES` aponta para uma instalação Angular existente; `BROWSER_EXECUTABLE` é opcional para um Chromium já instalado.

```bash
SASS_MODULE=/caminho/node_modules/sass \
NODE_PATH=/caminho/node_modules \
ANGULAR_NODE_MODULES=/caminho/projeto-angular/node_modules \
DS_EVIDENCE_DIR=/tmp/ds-test-evidence \
node --test tests/design-system.test.cjs
```

A suíte compila v1.1.0 e a versão atual com o mesmo Sass, compara contratos anteriores, valida classes, pacote, referências, login e comportamentos no Chromium. Não instala pacotes, chama APIs nem altera consumidores. Evidências ficam fora do pacote. A suíte bloqueia recursos externos para ser reproduzível: não homologa o layout legado com Tailwind CDN nem as fontes remotas. Os testes de ponteiro usam eventos controlados e geometria conhecida. A homologação complementar executou exemplos Angular e interações com mouse, teclado e toque emulado; o aceite visual humano foi aprovado após DS-R05.2. Leitores de tela, dispositivos físicos e outros motores de navegador não foram homologados.


### Aceite visual e geometria — DS-R05.1

A revisão DS-R05.1 corrigiu a composição visual; as correções foram aceitas pelo usuário após DS-R05.2. Não considere ausência de overflow uma aprovação de alinhamento ou legibilidade. Para uma prévia isolada já preparada, execute as verificações complementares:

```bash
DS_PREVIEW_URL=http://127.0.0.1:39289 \
DS_VISUAL_EVIDENCE_DIR=/tmp/ds-visual-evidence \
NODE_PATH=/caminho/node_modules \
node --test tests/visual-acceptance.test.cjs
```

Use `BROWSER_EXECUTABLE` quando necessário. A suíte usa Inter e recursos externos dos protótipos, mede bordas de cards equivalentes, altura/raio de controles, alinhamento, espaçamento e skeleton versus conteúdo final. Tolerância geométrica: até 1 px. Variantes compactas e componentes de conteúdo diferente não precisam ter dimensões iguais. A prévia deve servir apenas artefatos públicos copiados, nunca a raiz Git.

O grid horizontal do seletor e as larguras mínimas dos protótipos de tabela são composições locais homologadas; não constituem alteração global de classes nem regra obrigatória para formulários ou tabelas dos consumidores.


### Selects com e sem Tailwind — DS-R05.2

Os exemplos usam indicação visual local compatível com o acabamento legado, sem alterar o contrato global `.eb-select`. A seta SVG decorativa não substitui ou intercepta o controle HTML nativo. Execute apenas a homologação afetada:

```bash
DS_PREVIEW_URL=http://127.0.0.1:39289 \
DS_SELECT_EVIDENCE_DIR=/tmp/ds-select-evidence \
NODE_PATH=/caminho/node_modules \
node --test tests/select-acceptance.test.cjs
```

A suíte cobre 1280, 390 e 320 px, com e sem Tailwind, incluindo foco, teclado, espaço para a seta e disabled. Toque é emulado; dispositivos físicos e leitores de tela continuam dependendo de homologação própria.

## Seleção e revisão de extratos

Os padrões de dropdown com sugestão editável, marcadores de expansão, distribuição de colunas e ícones de consulta e exclusão estão na seção [Seleção de cadastro e revisão de extratos](enterprise_b2b_design_system.md#seleção-de-cadastro-e-revisão-de-extratos). A versão 2.0.0 altera o marcador nativo de `details/summary`; consulte a seção de [compatibilidade](CHANGELOG.md#compatibilidade) antes de atualizar aplicações existentes.
