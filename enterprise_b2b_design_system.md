---
name: "Enterprise B2B Design System"
description: "Design system corporativo B2B e ERP para ecossistemas de gestão comercial, decomposição tributária e análise de crédito"
---

## Overview

O **Enterprise B2B Design System** é o design system oficial para interfaces web conectadas a ecossistemas ERP empresariais. Focado em produtividade operacional, densidade de dados equilibrada e clareza analítica, ele padroniza fluxos fullstack complexos — como elaboração de propostas comerciais por praça/BU, simuladores e decomposições de regras tributárias, e auditoria/gestão de comunicação de crédito financeiro.

A experiência foi projetada especificamente para desenvolvedores backend que constroem interfaces em Angular com auxílio de IA, provendo padrões claros de layout em etapas numeradas (stepper vertical/cards), formulários corporativos, tabelas de consulta com estados de seleção, e painéis de totalizadores. O estilo visual é Corporativo Moderno (Clean Enterprise), priorizando contraste rigoroso (WCAG AA), legibilidade em telas de alta densidade e estados visuais explícitos (ativo, selecionado, bloqueado, alerta e sucesso).

## Colors

A paleta é fundamentada no azul corporativo clássico (`#214F78`), com azul foco analítico (`#35658F`), superfícies neutras de baixa fadiga visual (`#F4F6F8` e `#FFFFFF`), tons semânticos de alta legibilidade para regras fiscais e financeiras (verde aprovação `#2E7252`, vermelho bloqueio/inadimplência `#8F2929` e âmbar alerta `#9A6700`), além de azul suave para seleções de catálogo e badges (`#EDF3F8`).

- **Primary:** Azul institucional confiante, utilizado em cabeçalhos de ação principal, botões de submissão e ênfase de fluxo.
- **Focus / Accent:** Azul intermediário técnico para bordas ativas, tags, seleções e foco de navegação.
- **Surface / Background:** Fundo cinza frio corporativo com cards brancos de contorno sutil, eliminando reflexos e cansaço em jornadas longas.
- **Semantic:** Verde para aprovação e valores liberados, vermelho para rejeição ou divergência tributária, e amarelo/âmbar para avisos indicativos que não impedem envio. No **Dark Mode**, superfícies ou badges semânticos claros devem sempre receber texto escuro (ex.: `#10161D`), nunca branco, garantindo contraste mínimo WCAG AA (4,5:1).

```yaml
colors:
  brand-navy: "#214F78"
  brand-focus: "#35658F"
  brand-soft: "#EDF3F8"
  success: "#2E7252"
  success-bg: "#EFF8F3"
  warning: "#9A6700"
  warning-bg: "#FFF9E6"
  danger: "#8F2929"
  danger-bg: "#FFF3F3"
  danger-border: "#E6BCBC"
  border: "#DFE4E8"
  border-subtle: "#ECEFF2"
  text-muted: "#657282"
  light:
    primary: "#214F78"
    on-primary: "#FFFFFF"
    primary-hover: "#183E60"
    surface: "#FFFFFF"
    on-surface: "#172433"
    surface-variant: "#EEF2F5"
    on-surface-variant: "#636F7F"
    outline: "#DFE4E8"
    background: "#F4F6F8"
    on-background: "#172433"
  dark:
    primary: "#8BB5DE"
    on-primary: "#0A294A"
    primary-hover: "#A6C8EA"
    surface: "#1A232D"
    on-surface: "#E4EAF0"
    surface-variant: "#253240"
    on-surface-variant: "#9AA9B8"
    outline: "#3A4A5B"
    background: "#10161D"
    on-background: "#E4EAF0"
```

## Typography

Utiliza exclusivamente **Inter** (`Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`) para títulos, rótulos, corpo de texto, tabelas e valores numéricos/monetários, mantendo a identidade idêntica aos sistemas vigentes. Para códigos, referências de pedidos, valores monetários (R$) e alíquotas fiscais, utiliza `tabular-nums` sobre a própria **Inter** para garantir alinhamento numérico perfeito.

```yaml
typography:
  display-lg:
    fontFamily: "Inter"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Inter"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Inter"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.2px
  headline-lg-mobile:
    fontFamily: "Inter"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Inter"
    fontSize: 11px
    fontWeight: 700
    lineHeight: 14px
    letterSpacing: 0.5px
  mono-md:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Inter"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0px
```

## Layout & Spacing

O layout segue o modelo **Card-Sequential Workspace** (Área de Trabalho em Cartões Sequenciais), onde tarefas operacionais são divididas em seções com cabeçalho enumerado (`1. Origem`, `2. Filtros`, `3. Conferência`). O conteúdo principal fica centralizado com largura máxima de 1440px (`min(100%, 90rem)`) com padding de 24px a 32px.

- **Fonte-raiz obrigatória de 16px:** declare `html { font-size: 16px; }` e o tamanho do texto em `body { font-size: 14px; }`. As medidas em `rem` do sistema dependem dessa raiz (`90rem` = 1440px no conteúdo, `28rem` = 448px no card de login e no aviso flutuante). Nunca altere o `font-size` do `html`: com 14px, por exemplo, o card de login cai para 392px e o conteúdo para 1260px sem violar nenhuma outra regra.

- **Arquitetura de Portal Multi-Tela (App Shell):**
  - **Padrão Principal (Top Bar com Dropdowns por Categoria):** Barra superior fixa com marca à esquerda, 3 a 5 categorias principais centralizadas (destaque em `light-surface` + `brand-navy` na categoria ativa) e ações globais à direita (`Administrar Acessos`, `Sair`). Quando uma categoria possui várias subtelas, exibe um menu suspenso (`rounded-md`, sombra discreta) mantendo 100% da largura útil para tabelas.
  - **Alternativa (Menu Lateral Recolhível):** Opcional quando a operação exigir navegação fixa sempre visível em tela cheia.
- **Grid de Filtros:** Cards com grids flexíveis (`repeat(auto-fit, minmax(18rem, 1fr))`) para listas selecionáveis de opções com checkbox ou switch pills.
- **Régua de Espaçamento:** Base 8px com meio-passo de 4px para densidade tabular e campos de formulário alinhados.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 24px
```

## Elevation & Depth

As aplicações utilizam uma abordagem **Clean Flat & Structured Borders**, evitando sombras projetadas difusas que poluem a tela durante a leitura de centenas de itens tributários ou de catálogo:

- Superfícies padrão (`surface`) utilizam borda sólida de 1px `#DFE4E8`.
- Elementos selecionados ou em foco recebem borda `#35658F` com sutil fundo tintado `#F4F9FD`.
- Avisos e caixas de alerta utilizam fundos pastéis correspondentes (`#FFF9E6`, `#EFF8F3`, `#FFF3F3`) com bordas em 1px tonal.
- Modais e menus flutuantes usam sombra estruturada discreta (`0 10px 25px -5px rgba(23, 36, 51, 0.1)`).

## Shapes

Cantos arredondados suaves no padrão Apple (curvatura contínua e ergonômica), unificando a linguagem visual entre cards, botões e campos de entrada:

- **Botões e campos de entrada (inputs):** `12px` (`rounded` / `DEFAULT`), com bordas curvadas e confortáveis para mouse e toque.
- **Cards de seção e painéis:** `14px` a `16px` (`rounded-md` / `rounded-lg`), agrupando conjuntos funcionais com a mesma suavidade dos controles internos.
- **Checkboxes:** `6px` (`rounded-sm`), mantendo formato quadrado com cantos suaves.
- **Badges, contadores e tags de seleção:** `9999px` (`rounded-full`), diferenciando itens de status e contadores de itens selecionados.

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 14px
  lg: 16px
  xl: 22px
  full: 9999px
```

## Motion & Micro-interaction

Em ferramentas de cálculo e lançamento de propostas, transições desnecessárias atrasam o operador comercial. O movimento é mínimo, rápido e focado em feedback imediato:

- Botões e itens clicáveis: transição de cor de 100ms.
- Retração/expansão de painéis colapsáveis (filtros e acordions de montagem): 200ms ease-out.
- Modais e gavetas de conferência: 250ms cubic-bezier.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  panel-toggle:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  modal-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
```

## Voice & Content Strategy

A comunicação do sistema deve ser clara, direta e voltada ao negócio, sem expor detalhes técnicos ao usuário final:

- **Proibido termos técnicos na interface:** Nunca exibir nomes de tabelas, colunas de banco de dados, termos como "backend", "API", "endpoint", "ERP" ou identificadores internos de sistema. Toda etiqueta deve usar a linguagem natural da operação.
- **Sem badge de sessão:** Não exibir tags ou avisos de "Sessão autenticada".
- **Botões de ação efetiva / saída / entrada:** Botões como `Entrar`, `Sair`, `Remover` ou `Excluir` mantêm a aparência padrão em repouso (azul institucional no `Entrar`, neutro com borda padrão no `Sair`) e ficam vermelhos com texto branco **apenas no hover** (`hover:bg-danger hover:text-light-on-primary hover:border-danger`). O texto do botão `Entrar` usa 14px com peso 700 (`text-label-lg font-bold`).
- **Inputs numéricos / decimais:** Sempre ocultar as setas nativas (`spin-button`) em `input[type="number"]`.
- **Rodapé obrigatório (telas internas):** Toda tela interna deve conter um rodapé discreto e centralizado com o nome do sistema e o módulo atual (ex.: `Portal de Análise de Crédito · Consulta e comunicação`). Na tela de login, o rodapé não deve aparecer.
- **Padrão da tela de Login:** Card centralizado na tela (`max-w-[28rem]`, padding `2.25rem`, raio `14px` / `rounded-md` e fundo com gradiente radial azul suave no canto superior esquerdo), eyebrow da aplicação, título principal, subtítulo explicativo, campos de Usuário e Senha (`rounded` 12px) e botão principal `Entrar` (`rounded` 12px), sem rodapé.
  - Marca: caixa de 40px com o ícone da aplicação em 18px (tamanho padrão dos ícones Material do sistema).
  - Eyebrow (`ACESSO CORPORATIVO`) com 4px de espaço até o título (`mb-1`).
  - Rótulos `Usuário` e `Senha` em `label-lg` (14px/20px, peso 600); placeholders `Usuário` e `Senha`; campos com 44px de altura.
  - Botão `Entrar` com 48px de altura, largura total, **sem ícone**, texto em peso 700.
  - Erro de acesso aparece em dois lugares: alerta `danger` no card, acima dos campos, e notificação flutuante global.
- **Título da aba do navegador:** formato `<Página> | <Nome do sistema>` (ex.: `Entrar | Portal de Importação`, `Documentos e Faturas | Portal de Importação`). Cada rota define o seu título; em telas com módulos internos, o título acompanha o módulo ativo. O `<title>` base do `index.html` é só o nome do sistema.
- **Favicon:** SVG `64×64` com quadrado de cantos arredondados (`rx=14`) em `#214F78` e as iniciais do sistema em branco (Arial, `font-size=36`, centralizadas, `y=44`). Ex.: `FC` para Fluxo de Caixa e `PI` para Portal de Importação. Arquivo `public/favicon.svg`, referenciado por `<link rel="icon" type="image/svg+xml" href="favicon.svg">`.
- **Padrão de rótulos:** Frases substantivas curtas e diretas nos campos (`Praça comercial`, `Preço máximo final`, `Código ou descrição do produto`).
- **Ações em botões:** Verbo no infinitivo que explicita a operação (`Consultar catálogo`, `Calcular item`, `Gerar prévia do orçamento`, `Baixar PDF`, `Baixar Excel`).
- **Valores monetários e fiscais:** Sempre formatados em moeda nacional (`R$ 1.250,84`) com `tabular-nums`, e alíquotas expressas em porcentagem (`ICMS 18%`, `IPI 6,5%`).

- **Ações e espaçamento:**
  - Entre botões vizinhos: `gap-3` (`12px`) horizontal e vertical com `flex-wrap`, garantindo que ações como `Consultar anexos` e `Consultar títulos do embarque` quebrem para a linha seguinte mantendo o mesmo espaçamento.
  - Entre filtros em grid: `gap-4` (`16px`); entre painéis sequenciais: `gap-6` (`24px`); entre cabeçalho do painel e tabela: `mb-4` (`16px`).
  - Em listas de avisos e múltiplas pendências: espaçamento compacto e uniforme (`gap-1.5` / `6px`).
- **Filtros e busca de cadastro:**
  - Formulários distribuem filtros em múltiplas linhas (`grid-cols-1 md:grid-cols-3` ou `lg:grid-cols-4`).
  - Campos de catálogo (como filial e porto) usam `<select>` padronizado; opções abrangentes usam rótulos claros como `Todas as filiais`, `Todos os fornecedores` e `Qualquer pedido`.
  - Busca de fornecedor usa placeholder `Código ou nome` e exibe resultados selecionáveis logo abaixo com código, nome e indicação visual do item selecionado.
  - **Cliente e rede:** posicione **Buscar por** primeiro e **Código do cliente \*** ao lado. Em telas estreitas, empilhe na mesma ordem. Enter no código abre os resultados logo abaixo. Um código principal restringe a próxima busca por nome àquela rede. Selecionar fecha a lista e preserva o filtro. Editar o código limpa o filtro.
  - **Código e descritivo:** agrupe o código editável e o descritivo selecionado num controle com uma única borda externa. Mantenha o descritivo numa faixa azul suave abaixo do código, com quebra para nomes longos. Aplique o mesmo padrão ao cliente, plano de pagamento, cobrança, filial e vendedor.
- **Painéis expansíveis e tabelas:**
  - Ocultar sempre o marcador triangular nativo de `details/summary`, inclusive nos controles fora de `.eb-collapsible`. Usar controles explícitos e acessíveis para abrir conteúdo. Campos de seleção mantêm a seta própria do dropdown.
  - Painel expansível: cabeçalho clicável (`p-6`), ícone de contexto, título, subtítulo e indicador de expansão (`expand_less`/`expand_more`).
  - Tabela operacional: título estilizado (`label-lg` em `brand-navy`), referência, descrição longa com quebra automática dentro da célula (`break-words`), foto do item, badge de situação e múltiplas pendências empilhadas com `gap-1.5`.
- **Uploads, fotos e feedback:**
  - Seletor de arquivos com `<button type="button">` nativo (abre por clique, `Enter` ou `Espaço` com `focus-visible`), exibindo formatos aceitos, seleção múltipla e estados de progresso, sucesso e erro por arquivo. Filas simuladas são identificadas explicitamente como demonstração.
  - Fotos com 3 estados explícitos: carregando, sem foto cadastrada e miniatura clicável com modal de ampliação.
  - **Notificação flutuante global:** erros de validação, falhas de operação, avisos, informações e confirmações de sucesso usam `alert-floating-toast`, também no login. Exiba no canto superior direito (24px das bordas; 12px em telas de até 600px), com fundo escuro, ícone de severidade e ação Fechar aviso. A notificação entra e sai deslizando pela direita.
  - **Toda falha vai para a notificação:** toda mensagem de erro que a tela mostra (falha de consulta, gravação ou exportação, recusa de permissão da API, como filial, banco ou rotina não liberada, e validação ao clicar em Consultar ou Salvar) abre também a notificação flutuante, mesmo quando a tela já mostra o aviso no próprio bloco. A notificação abre de novo a cada tentativa que falha, inclusive com a mesma mensagem. A mesma mensagem que já está aberta não abre uma segunda notificação: só reinicia o tempo. A validação enquanto a pessoa digita, junto do campo, não abre notificação.
  - **Um mecanismo só:** a aplicação liga o erro de cada tela à notificação por um único mecanismo (por exemplo, um sinal de erro que, ao receber uma mensagem, também chama a notificação), para nenhuma tela esquecer. Não chamar a notificação à mão em cada tratamento de erro. Ao criar ou tocar numa tela, conferir que o erro dela passa por esse mecanismo e cobrir com teste uma recusa da API (por exemplo, 403) aparecendo na notificação. O verificador `tools/verificar-telas.mjs` do Design System confere todas as telas: o erro mostrado numa caixa de alerta de erro precisa vir do mecanismo, ou cada ponto que grava a mensagem precisa chamar a notificação logo ao lado.
  - Preserve `aria-invalid="true"` e o destaque visual no campo. Listas de impedimentos, confirmações e motivos de bloqueio podem continuar nos detalhes da operação para consulta depois que a notificação fechar.
- **Paginação (duas variantes):**
  - **Toda lista que cresce com os dados tem paginação:** tabela cujas linhas vêm de uma consulta ou de um cadastro (títulos, contas, clientes, histórico, envios, resultados de busca, itens de um pedido) já nasce com a paginação de total conhecido, inclusive quando a consulta tem limite (por exemplo, até 30 ou 500 linhas), também nos blocos de detalhe e nas abas. Isenta só a tabela de tamanho fixo pela natureza (faixas do aging, linhas de um demonstrativo, uma linha por banco, por rotina, por semana do horizonte ou por dia do período) ou a lista curta de um único registro aberto no detalhe. A isenção fica escrita na própria tabela, com o motivo, no atributo `data-sem-paginacao` (por exemplo, `<table data-sem-paginacao="uma linha por banco">`). Filtro, busca ou nova consulta voltam à página 1. Use um único componente de paginação na aplicação, sem paginação feita à mão em cada tela. O verificador `tools/verificar-telas.mjs` confere todas as telas: tabela montada por `@for` sem o componente de paginação no mesmo bloco, e sem isenção com motivo, reprova.
  - **Total conhecido (`pagination-known-total`):** Exibe seletor de quantidade por página (`10`, `25`, `50`), `Página X de Y` com faixa de resultados e controles `Anterior` e `Próxima` (desabilitados nos extremos).
  - **Apenas próxima página (`pagination-next-only`):** Quando o serviço informa apenas a página atual e se existe próxima, exibe `Página X`, seletor por página e controles `Anterior`/`Próxima` com estados desabilitados correspondentes.
  - Em ambas, ações sobre a grade deixam explícito o alcance na página atual (`Baixar Excel da página`, `Aplicar aos selecionados nesta página`).
  - Em ambas, trocar de página leva a tela ao topo da lista (ver **Navegação: abrir detalhe e trocar de página**).
  - **Rodapé responsivo:** o rótulo **Por página** e o seletor ficam lado a lado, centralizados verticalmente. O rodapé e os grupos de controles permitem quebra de linha quando o espaço não comporta todos os elementos. Preserve a ordem dos controles e da navegação por teclado na quebra. Em 320 px, valide que o seletor, o indicador de página, **Anterior** e **Próxima** ficam dentro do cartão e que o rodapé não cria rolagem horizontal.
- **Navegação superior (Lei de Fitts):**
  - **Item atual do submenu:** muda só fundo (`brand-soft`), cor (`brand-navy`) e peso (semibold); o tamanho do texto é o mesmo dos demais itens (`body-md`, 14px), para o rótulo não mudar de largura nem quebrar linha ao ser selecionado. Os itens não quebram linha (`whitespace-nowrap`) e o submenu tem largura mínima de `15rem` (`min-w-60`) e acompanha o rótulo mais longo (`w-max`).
  - **Alvos amplos e baixa distância:** Gatilhos de categoria com altura mínima de `40px` (`min-h-[40px] px-4 py-2`), barra fixa no topo (`sticky top-0`) aproveitando a borda superior da janela e itens de submenu em largura total (`w-full min-h-[40px]`) abertos logo abaixo do gatilho (`mt-1.5`) para reduzir o deslocamento do ponteiro e erros de clique.
  - Indicador deslizante (`#nav-slide-pill`) acompanha a subtela ativa. Abrir ou fechar um menu mantém o indicador na categoria da tela atual; ao escolher uma subtela no menu (ex.: `Pedidos & Embarques` em `Operações`), o indicador acompanha a seleção e permanece na categoria após fechar o menu. Inclui navegação por teclado (`Tab`, `Enter`/`Espaço`, `Escape`), `focus-visible` e respeito a `prefers-reduced-motion: reduce`.
  - **Triângulo seguro (Safe Triangle):** Em menus e painéis com submenus abertos por ponteiro, manter tolerância de `~300ms` enquanto o cursor se desloca na diagonal dentro do triângulo formado entre a posição anterior e os cantos do submenu, evitando fechamento acidental.
- **Carregamento (Skeleton vs. Spinner):**
  - Respostas abaixo de `1s`: não exibir indicador para evitar piscar a interface.
  - Layout conhecido antes da resposta (tabelas, cards de pedido, listas): usar **Skeleton** (`loading-skeleton-table`, `loading-skeleton-card`) com blocos no formato do conteúdo.
  - Layout dinâmico ou dependente dos dados (abas cujo conteúdo muda conforme retorno): usar **Spinner** (`loading-spinner`).
  - Em formulários editáveis, o indicador de carregamento acompanha somente o pedido vigente. Veja [Consultas com edição durante o carregamento](#consultas-com-edição-durante-o-carregamento).
- **Hierarquia de KPI e totalizadores:** Em cards de resumo e faturamento, o indicador principal recebe destaque (`headline-lg` com `tabular-nums`) e o complemento ou meta fica menor logo abaixo (`body-sm` ou `body-md` em `text-text-muted`) — nunca dois números do mesmo peso competindo.
- **Peso entre ações de formulário:** Em formulários internos, a ação principal (`Salvar`, `Confirmar`, `Emitir pedido`) é preenchida e dominante (`button-primary`), enquanto `Cancelar` ou `Voltar` fica ao lado com menor destaque (`button-secondary` vazado). Mantém-se intacta a regra homologada de `Entrar`, `Sair`, `Remover` e `Excluir` (hover vermelho).
- **Filtros por seletor de modo (Lei de Jakob):** Quando uma consulta aceita critérios mutuamente exclusivos (ex.: `Nome`, `Código`, `CNPJ`, `Código de barras`), usar um seletor de modo (`filter-mode-selector`) que exibe apenas o campo ativo, evitando dois campos que se travam mutuamente.
- **Formulários e Checkboxes (WCAG 2.2):** Rótulos fixos sempre acima do campo; placeholder apenas para exemplo de formato (`DD/MM/AAAA`, `00.000.000/0000-00`) nos formulários internos (mantendo `Usuário` e `Senha` no login). Checkboxes (`checkbox-accessible`) ficam à esquerda do texto, alinhados à **primeira linha** quando o texto quebra, com área clicável mínima de `24×24 px` e rótulo clicável.

## Components

No pacote exportado do Stitch, cada arquivo de componente é empacotado em sua pasta `component_<nome>/code.html` na raiz do pacote (correspondente aos arquivos-fonte em `components/`). Cada arquivo contém os componentes estilizados com os marcadores `<!-- COMPONENT: nome -->`, CSS e JavaScript necessários.

- **Alert** → `component_alert/code.html` (fonte `components/alert.html`): `alert-info`, `alert-warning`, `alert-error`, `alert-floating-toast`, `alert-compact-list`
- **Badge** → `component_badge/code.html` (fonte `components/badge.html`): `badge-status-success`, `badge-status-faturado`, `badge-status-danger`, `badge-status-warning`, `badge-numeric`, `badge-dot`
- **Button** → `component_button/code.html` (fonte `components/button.html`): `button-primary`, `button-secondary`, `button-destructive`, `button-icon`, `button-with-icon`, `button-action-group`, `button-form-pair`
- **Card** → `component_card/code.html` (fonte `components/card.html`): `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`, `card-expandable`, `card-kpi`
- **Input Field** → `component_input_field/code.html` (fonte `components/input-field.html`): `input-field-text`, `input-field-error`, `input-field-icon`, `input-field-decimal`, `select-catalog`, `supplier-lookup`, `filter-mode-selector`, `checkbox-accessible`
- **Table** → `component_table/code.html` (fonte `components/table.html`): `table-standard`, `table-interactive`, `table-operational`
- **Upload & Photos** → `component_upload_photos/code.html` (fonte `components/upload-photo.html`): `file-uploader`, `photo-loading`, `photo-empty`, `photo-zoom`
- **Pagination** → `component_pagination/code.html` (fonte `components/pagination.html`): `pagination-known-total`, `pagination-next-only`
- **Navigation** → `component_navigation/code.html` (fonte `components/navigation.html`): `top-nav-bar`
- **Rich Text Editor** → `component_rich_text_editor/code.html` (fonte `components/rich-text-editor.html`): `rich-text-editor-empty`, `rich-text-editor-image-selected`, `rich-text-editor-table-insert`, `rich-text-editor-table-editing`, `rich-text-editor-demo`
- **Loading** → `component_loading/code.html` (fonte `components/loading.html`): `loading-skeleton-table`, `loading-skeleton-card`, `loading-spinner`
- **Recipient Input** → `component_recipient_input/code.html` (fonte `components/recipient-input.html`): `recipient-input-chips`, `recipient-input-suggestions`, `recipient-input-error`, `recipient-input-demo`
- **Navegação ao abrir detalhe e trocar de página** → `component_detail_navigation/code.html`: `detail-navigation-demo` (linha que abre detalhe, paginação que volta ao topo da lista, foco e movimento reduzido)

### Tabela de comparação por item

Use `.eb-table-wrap` com `.eb-table.eb-table-comparison` para comparar campos do mesmo item lado a lado. Identifique o item com um `caption` visível e alinhado à esquerda. Nomeie os dois lados em `th scope="col"` e cada campo em `th scope="row"`. Aplique `.num` aos títulos e às células de códigos numéricos, quantidades e valores. Use `.eb-hint` abaixo do valor para observações, como a modalidade do IPI. Mantenha as divisórias em todas as colunas e permita a quebra de texto nos rótulos em telas estreitas. A segunda coluna de dados recebe destaque no cabeçalho para indicar o documento em conferência.

### Campo de texto multilinha

Use `textarea.eb-input` para texto simples com várias linhas. O campo começa com `3.5rem` de altura e pode ser redimensionado na vertical até `8rem`. Conteúdo acima desse limite deve rolar dentro do campo. Associe um rótulo ao controle e preserve o foco visível. Quando o formulário precisar de mais espaço de edição, defina um limite específico e mantenha a rolagem interna.

### Rich Text Editor (mensagem de e-mail)

Editor do corpo/mensagem de e-mails enviados pelos portais. Padrão nascido no portal de análise de crédito e consolidado com tabela no portal de fluxo de caixa.

- **Estrutura:** rótulo → barra (`role="toolbar"`) → faixa de ajuste opcional (imagem ou tabela, `role="group"`) → área editável (`role="textbox"`, `aria-multiline="true"`) → dica. Barra, faixa e área unidas (cantos de 8px só nas pontas).
- **Barra:** N, I, S, • Lista, 1. Lista, ▦ Tabela, Anexar imagem; botões brancos com borda `#C5D2DD`, texto `brand-navy`, 13px/700, **8px entre botões**.
- **Área:** Arial 14px, `line-height: 1.6`, padding 18px, `min-height: 310px`, `max-height: 650px`, rolagem interna; nunca `textarea` com redimensionamento livre. Placeholder por `::before` com o mesmo recuo do texto.
- **Imagens:** PNG/JPG embutidas (colar, arrastar, botão); até 4, 1 MB cada, 2 MB no total; faixa verde (`#EDF8F5`/`#B9DCD2`/`#245C52`): largura 120–720px (passo 20), mover, excluir, concluir.
- **Tabela:** faixa `brand-soft` Inserir tabela (linhas 1–30, colunas 1–8, cabeçalho opcional); com o cursor numa célula: + Linha abaixo, + Coluna à direita, Excluir linha, Excluir coluna, **Excluir tabela** (`danger`). Estilos sempre em linha: tabela `border-collapse:collapse;width:100%`; célula `border:1px solid #dfe4e8;padding:6px 8px;vertical-align:top`; cabeçalho + `background-color:#edf3f8;text-align:left`.
- **Erros:** `alert-floating-toast`, não inline.
- **Backend obrigatório:** `sanitize-html` (lista fechada de tags, atributos e estilos); recusar imagem externa ou SVG com mensagem clara; imagens como anexos `cid` no envio; `data:` só na prévia; prévia em `iframe` com `sandbox=""`; tabela sem texto não conta como conteúdo; versão texto do e-mail sem tags.

### Seleção de cadastro e revisão de extratos

- A escolha de cadastro usa um dropdown padronizado (`eb-select`). As opções mostram código, nome, agência e conta quando essas informações são necessárias para distinguir os cadastros.
- A identificação prévia por dados do documento aparece como sugestão editável. A aplicação seleciona automaticamente somente uma correspondência única entre os cadastros permitidos ao usuário. Quando há várias correspondências, apresenta as opções para escolha.
- A seleção de vários cadastros é ativada por uma caixa de seleção com rótulo explícito. O campo de seleção fica disponível junto ao formulário.
- Ocultar o marcador triangular nativo de `details/summary` em toda a aplicação. A seta própria do dropdown identifica o campo de seleção. O SCSS oficial inclui a supressão do marcador nativo.
- Na tabela de revisão, Histórico recebe o espaço flexível. Data, Valor e ações usam larguras limitadas ao conteúdo necessário. O campo Valor é alinhado à direita e usa algarismos de largura uniforme. A ação deve acomodar ícone e texto.
- Usar as tabelas de sugestões e consulta da mesma tela como referência de distribuição das colunas. Como exemplo de composição local, Data pode usar 11 rem, Valor 10 rem e a ação de excluir 11 rem, com Histórico ocupando o espaço restante. Ajustar às informações reais da tela e conferir valores longos, sinais negativos e rolagem em telas estreitas.
- Excluir segue o mesmo padrão de cores de Sair (`eb-btn eb-btn-danger`), com ícone `delete` antes do texto. Em repouso, fundo de superfície, texto azul institucional e borda padrão. No hover habilitado, fundo e borda vermelhos com texto branco.
- Botões de consulta e de abertura de sugestões usam o ícone de lupa `search` antes do texto, como em Ver sugestão. O texto identifica a ação e o ícone decorativo usa `aria-hidden="true"`.
- Na exclusão de uma linha, o nome acessível identifica a linha. Exemplo de composição Angular com estilos existentes.

```html
<button type="button" class="eb-btn eb-btn-danger" [attr.aria-label]="'Excluir linha ' + linha.id">
  <span class="material-symbols-outlined" aria-hidden="true">delete</span>
  <span>Excluir linha</span>
</button>
<button type="button" class="eb-btn eb-btn-secondary">
  <span class="material-symbols-outlined" aria-hidden="true">search</span>
  <span>Ver sugestão</span>
</button>
```

A validação visual confere a ausência do marcador triangular nativo, a seta do dropdown, foco por teclado, seleção manual após a sugestão, ícones e textos dos botões, cores de repouso e hover, espaço do Histórico e legibilidade do Valor.

Fluxo da escolha de cadastro e revisão:

```mermaid
flowchart TD
  A[Aplicação lista os cadastros permitidos] --> B[Documento sugere banco, agência e conta]
  B --> C{Há uma correspondência única?}
  C -->|Sim| D[Seleciona a sugestão como valor inicial]
  C -->|Não| E[Mostra as opções para escolha manual]
  D --> F[Usuário pode trocar a seleção]
  E --> F
  F --> G{Usuário ativa seleção múltipla?}
  G -->|Não| H[Consulta um cadastro]
  G -->|Sim| I[Consulta os cadastros selecionados]
```

### Campo de filial e de empresa

Regra obrigatória em toda tela que escolhe filial ou empresa para consultar, filtrar, exportar ou gravar dados do WinThor.

- **Sempre lista suspensa:** o campo é um `eb-select`, nunca um campo de digitar código. Quem usa não precisa saber o código da filial de cor.
- **Só o que a pessoa pode ver:** as opções vêm da API e trazem apenas as filiais liberadas para a matrícula na permissão de acesso a dados do WinThor (rotina 131). A tela não monta a lista sozinha nem mostra filial que a pessoa não pode consultar.
- **Texto das opções:** código e nome da filial, com cidade e UF quando ajudam a distinguir (por exemplo, "2 · Filial Exemplo (Cidade/UF)"). A primeira opção, vazia, diz o que acontece sem escolha: "Todas as filiais liberadas".
- **Carregando e falha:** enquanto a lista carrega, o campo fica desabilitado com o texto "Carregando filiais…". Se a lista não carregar, fica só a opção de todas as filiais liberadas, com o aviso "(lista indisponível)"; a API continua limitando a consulta às filiais liberadas.
- **Rótulo e ajuda:** rótulo "Filial" (ou "Empresa", conforme a tela), sem "(opcional)". A dica abaixo, quando houver, explica que aparecem só as filiais liberadas para a matrícula.
- **Um componente só:** a aplicação usa um único componente de filial em todas as telas, com a lista carregada uma vez por sessão, para todas mostrarem as mesmas opções do mesmo jeito.
- **A API decide:** a lista na tela é só a navegação. A API confere a liberação em cada consulta: filial pedida fora da liberação é recusada com a razão; consulta sem filial considera só as filiais liberadas; matrícula sem nenhuma filial liberada não vê dados.
- **Recusa e falha na notificação:** a recusa da API para uma filial não liberada aparece na notificação flutuante de erro, com a mensagem que diz onde pedir a liberação; a falha ao carregar a lista aparece na notificação de atenção (ver "Notificação flutuante global").
- **Teste:** conferir que o campo é lista suspensa, que aparecem só as filiais liberadas, a opção vazia, o estado de carregamento e de falha, e que a API recusa uma filial não liberada pedida direto pelo endereço.

```html
<label class="eb-field">
  <span class="eb-label">Filial</span>
  <select class="eb-select" name="codFilial" aria-describedby="filial-ajuda">
    <option value="">Todas as filiais liberadas</option>
    <option value="1">1 · Matriz Exemplo (Cidade A/UF)</option>
    <option value="2">2 · Filial Exemplo (Cidade B/UF)</option>
  </select>
  <span class="eb-hint" id="filial-ajuda">Somente as filiais liberadas para a sua matrícula.</span>
</label>
```

Fluxo do campo de filial:

```mermaid
flowchart TD
  A[Tela abre] --> B[API lista as filiais liberadas para a matrícula]
  B --> C{Lista carregou?}
  C -->|Sim| D[Mostra Todas as filiais liberadas e cada filial liberada]
  C -->|Não| E[Mostra só Todas as filiais liberadas, com aviso]
  D --> F[Pessoa consulta]
  E --> F
  F --> G{Escolheu uma filial?}
  G -->|Sim| H{Filial liberada para a matrícula?}
  H -->|Sim| I[API consulta só essa filial]
  H -->|Não| J[API recusa e diz qual liberação falta]
  G -->|Não| K[API consulta só as filiais liberadas]
```

### E-mails do portal (assinatura, prévia e tabelas)

Regra obrigatória para todo e-mail enviado por um portal WinThor (manual, agendado, alerta ou outro). A regra curta também está nas regras globais de trabalho; aqui fica o como fazer.

- **Assinatura única:** imagem no fim do corpo, `width="600"`, `style="max-width:100%;height:auto"`, dentro de um `div` com a versão (`data-assinatura-versao`). No envio, embutida por `cid`; na prévia, por `data:`. Uma assinatura só por sistema, cadastrada numa tela própria e versionada. Sem assinatura cadastrada, o e-mail sai sem ela e a prévia mostra o aviso "Sem assinatura cadastrada: o e-mail sai sem assinatura." (`alert-warning`).
- **Prévia em todo envio:** botão secundário "Ver prévia" (ícone `preview`) no formulário e "Prévia" em cada linha de cadastros que enviam. Mostra assunto, Para, Cópia, anexos e o corpo com a assinatura, sem enviar nem gravar. Corpo num `iframe` com `sandbox=""` e `referrerpolicy="no-referrer"`. Qualquer mudança no formulário apaga a prévia e invalida as respostas anteriores ainda em trânsito. Aplicar o padrão de [Consultas com edição durante o carregamento](#consultas-com-edição-durante-o-carregamento). Quando o envio só sai se algo acontecer (alerta), a prévia diz que nada seria enviado.
- **Tabelas para dados:** item com mais de um campo vai em tabela com cabeçalho; lista com marcadores só para itens de um campo (avisos, observações). Dados do envio (período, filtros, anexos) num quadro de duas colunas campo/valor.
- **Estilo da tabela (sempre em linha, por causa dos clientes de e-mail):** `border-collapse:collapse`; célula `padding:6px 12px;border-bottom:1px solid #dfe4e8`; cabeçalho `background:#214f78;color:#fff;font-weight:bold;text-align:left`; valores `text-align:right;white-space:nowrap`; negativos `color:#8f2929`; linha de total `font-weight:bold;background:#edf3f8`. Fonte do corpo Arial/Helvetica 14px, cor `#172433`; rodapé 12px `#657282`.
- **Versão em texto:** todo e-mail tem a versão texto; tabelas viram linhas com colunas separadas por ` | `.
- **Segurança:** texto de dados sempre escapado; mensagem livre passa pela limpeza do Rich Text Editor.

### Consultas com edição durante o carregamento

Em buscas, filtros e prévias que permitem editar enquanto a API responde, associe cada consulta aos critérios enviados. Ao editar um campo relevante, invalide o pedido anterior e retire os resultados que já não correspondem ao formulário. Apenas o pedido vigente pode publicar dados ou erros, definir o carregamento ou mover o foco.

Mantenha o bloqueio completo quando a consulta é curta e a edição durante a espera não ajuda a tarefa. Use numeração de pedidos ou cancelamento equivalente quando a pessoa precisa ajustar critérios durante a consulta. A numeração protege a tela mesmo se a API concluir o pedido anterior depois do atual.

Exemplo Angular com numeração de pedidos. Ligue `editar()` a cada mudança relevante e `consultar()` à ação Buscar ou Ver prévia. Na paginação, reaproveite os filtros efetivamente aplicados.

```ts
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-consulta-editor',
  template: `
    <label for="termo">Termo da consulta</label>
    <input id="termo" class="eb-input" [value]="termo()" (input)="editar($event)" />
    <button type="button" class="eb-btn eb-btn-primary" [disabled]="carregando()" (click)="consultar()">
      Buscar
    </button>

    <section aria-label="Resultado da consulta" [attr.aria-busy]="carregando()">
      @if (erro(); as mensagem) {
        <p role="alert">{{ mensagem }}</p>
      }
      @if (resultado(); as itens) {
        <ul>
          @for (item of itens; track item.id) {
            <li>{{ item.nome }}</li>
          } @empty {
            <li>Nenhum resultado encontrado.</li>
          }
        </ul>
      }
    </section>
  `,
})
export class ConsultaEditor {
  private readonly http = inject(HttpClient);
  private pedidoAtual = 0;
  readonly termo = signal('');
  readonly carregando = signal(false);
  readonly erro = signal('');
  readonly resultado = signal<{ id: number; nome: string }[] | null>(null);

  editar(evento: Event): void {
    this.termo.set((evento.target as HTMLInputElement).value);
    this.pedidoAtual++;
    this.resultado.set(null);
    this.erro.set('');
    this.carregando.set(false);
  }

  async consultar(): Promise<void> {
    if (this.carregando()) return;
    const pedido = ++this.pedidoAtual;
    const termo = this.termo().trim();
    this.resultado.set(null);
    this.erro.set('');
    this.carregando.set(true);

    try {
      const itens = await firstValueFrom(
        this.http.get<{ id: number; nome: string }[]>('/api/consulta', { params: { termo } }),
      );
      if (pedido === this.pedidoAtual) this.resultado.set(itens);
    } catch {
      if (pedido === this.pedidoAtual) this.erro.set('Não foi possível consultar. Tente novamente.');
    } finally {
      if (pedido === this.pedidoAtual) this.carregando.set(false);
    }
  }
}
```

Teste mínimo: inicie a consulta A, edite um campo, inicie a consulta B e faça A terminar depois de B. A tela deve manter o resultado de B. Repita com erro em A enquanto B está em andamento e confira que o erro antigo não aparece e que o indicador de B continua ativo. Em prévias de e-mail, confira também que editar o formulário retira a confirmação vinculada à prévia anterior.

### Ajuda em balão (❓)

Um ❓ pequeno ao lado de um termo do negócio que não é óbvio explica o termo num balão, sem a pessoa sair da tela. Serve para quem é novo ou é de outra área.

- **Onde vai, em toda tela:** no título da tela; no título de todo bloco (tabela, gráfico, resumo, lista, detalhe aberto pelo clique, formulário de cadastro, prévia e janela), sem exceção; em todo indicador (card de número); e nos termos do negócio que geram dúvida (por exemplo, "Falta conciliar", "Recentes", "Compensação"). Toda tabela fica num bloco com título, e é esse título que leva o ❓. Bloco de título dinâmico (o nome do registro ou um total) também leva o ❓, que explica o bloco e não o valor.
- **Onde não vai:** em todo campo de formulário (só no que gera dúvida) e dentro de botão, link, aba ou outro elemento clicável, porque o clique no ❓ acionaria o elemento.
- **Card clicável (card que filtra ou abre algo):** o ❓ fica no canto superior direito do card, fora do botão: o botão e o ❓ ficam lado a lado num invólucro com `position: relative`, e o ❓ em `position: absolute`. O título do card reserva espaço à direita para o ❓ não cobrir o texto.
- **O que o texto diz:** o que o bloco ou o indicador mostra e para que serve, de onde vem o número e o que o clique faz, quando houver. Sem nome técnico (tabela, coluna, código interno) e sem número de questão em aberto; rotina do sistema pode ser citada pelo número, que é como o usuário a conhece.
- **Texto:** uma ou duas frases, até 200 caracteres, na linguagem do glossário do projeto. Os textos ficam num arquivo só da aplicação, escrito a partir do glossário, para não divergirem.
- **Abrir e fechar:** abre ao passar o mouse, ao chegar pelo Tab e ao tocar ou clicar (aí fica aberto); fecha ao tirar o mouse (se não foi fixado), com Esc, clicando fora, rolando a tela ou mudando o tamanho da janela.
- **Não roubar o campo:** o ❓ não é `<button>`, porque dentro de um `<label>` o primeiro elemento rotulável vira o alvo do rótulo. Usar `role="button"`, `tabindex="0"`, Enter e Espaço, e `preventDefault` no clique para não ativar o campo.
- **Acessibilidade:** `aria-label="O que é <termo>?"`, `aria-expanded`, e o balão com `role="tooltip"` ligado por `aria-describedby` enquanto aberto.
- **Posição:** o balão é `position: fixed`, calculado pela posição do ❓, para não ser cortado por tabelas com rolagem; abre embaixo e, perto do fim da tela, em cima; largura até 280 px.
- **Estilo:** classes `eb-help`, `eb-help-icon` (16 px, fundo `--brand-soft`, ❓ `--brand-navy`; ao passar o mouse ou aberto, invertido) e `eb-help-balloon` (fundo `--on-surface`, texto claro, 13 px).
- **Não substitui:** a dica nativa do navegador (`title`) continua nos botões; o ❓ é para termos.
- **Teste:** abre e fecha pelo mouse, pelo teclado e pelo toque; Esc e clique fora fecham; clicar no ❓ dentro do `<label>` não ativa o campo; todo texto tem até 200 caracteres.
- **Validação de todas as telas:** a aplicação tem um teste único que lê todos os templates e reprova quando falta ❓ no título de uma tela, no título de um bloco ou num indicador, quando uma tabela está num bloco sem título, quando o ❓ está dentro de elemento clicável, quando um ❓ usa um texto que não existe ou um texto fica sem uso, e quando um texto passa de 200 caracteres, não termina com ponto ou mostra nome técnico ou questão em aberto. O verificador é o `tools/verificar-telas.mjs` do Design System, rodado no CI de cada aplicação em modo `--exigir` depois que ela estiver adequada (veja o README). Tela nova ou alterada só passa com ele verde.

```html
<label class="eb-field">
  <span class="eb-label">Compensação<span class="eb-help"><span class="eb-help-icon" role="button" tabindex="0" aria-label="O que é Compensação?" aria-expanded="false">?</span></span></span>
  <select class="eb-select">...</select>
</label>
```

### Leitura de documento (animação)

Enquanto um arquivo é lido (por exemplo, o PDF de um extrato), uma folha com uma lupa passando mostra que a leitura está acontecendo; no fim, a folha mostra ✓ (lido) ou ✗ (não lido).

- **Só enquanto lê de verdade:** a lupa passa em ciclo enquanto a leitura não termina; o ✓ ou o ✗ vem do resultado real, nunca de um tempo fixo. O ✓ some depois de alguns segundos; o ✗ vem junto da mensagem com o motivo.
- **Por cima da tela:** a leitura aparece numa camada que cobre a tela (fundo escurecido e um quadro no centro com a animação, o progresso e o botão de cancelar), e não como um bloco a mais no meio da página. O quadro é `role="dialog"` com `aria-modal="true"`, o foco vai para "Cancelar leitura" e Esc cancela; com o ✓ ou o ✗, Esc fecha na hora.
- **Texto continua:** a animação é decorativa (`aria-hidden="true"`). O progresso ("Lendo a página 2 de 3...") e o botão de cancelar ficam ao lado, em texto, com `role="status"`.
- **Movimento reduzido:** com `prefers-reduced-motion: reduce`, tudo fica parado: a lupa no meio da folha e o resultado sem animação.
- **Sem nada de fora:** SCSS com as cores do Design System; nada de Tailwind, CDN ou fonte carregada da internet. Protótipos em outras tecnologias são reescritos assim.
- **Estilo:** classe `eb-doc-reading` com os estados `is-reading`, `is-success` e `is-error`; a folha tem 176 × 224 px e uma passada dura 2,1 s (`--scan`).
- **Teste:** os três estados mostram o que devem; cancelar esconde na hora; o ✓ some depois do tempo; o SCSS tem o bloco de movimento reduzido e nenhum endereço de fora.

### Badges lado a lado

Quando dois ou mais badges ficam na mesma linha (por exemplo, a situação "Conciliado" e a contagem "2 pend." numa célula de tabela), todos ficam na mesma linha e na mesma altura, com ou sem bolinha e ícone.

- **Por que desalinha:** o `eb-badge` é `inline-flex`, e o navegador o alinha pela linha de base do primeiro item. Quando o primeiro item é a bolinha (`eb-badge-dot`) ou um ícone, sem texto, essa linha de base é a borda de baixo dele, e o badge sobe ou desce em relação ao badge vizinho que começa com texto.
- **Regra:** `eb-badge` usa `vertical-align: middle`, e o ícone dentro do badge tem `font-size` e `line-height` de 14 px, a altura do texto do badge. Não corrigir tela por tela com margem ou `top`.
- **Grupo com espaçamento:** quando os badges ficam num contêiner `flex` com `gap`, não somar margem lateral nos badges.
- **Teste:** um teste de estilo confere `vertical-align: middle` no `eb-badge` e a altura do ícone; na homologação, conferir uma célula com badge com bolinha, com ícone e só com texto lado a lado.

### Atalho de busca no topo

Quando a aplicação tem uma tela de busca geral (por exemplo, "Busca de pagamento"), o topo oferece um atalho para ela, ao lado do nome do usuário.

- **Só a lupa:** um botão redondo de 36 px, com o ícone `search`, que leva à tela de busca com o cursor já no campo. Não colocar um campo de digitar no topo: o conteúdo do topo tem largura máxima, e mesmo em monitor grande o campo aperta as categorias do menu, que passam para uma segunda linha.
- **Cores:** parado, fundo `--brand-soft` e lupa `--brand-navy`, para não parecer desativado. Ao passar o mouse, fundo `--brand-navy` e lupa `--on-primary`.
- **Tela atual:** na tela de busca, a lupa fica marcada como o mouse por cima (`is-active` e `aria-current="page"`), como a categoria atual do menu.
- **Acessibilidade:** `aria-label` e `title` com o nome da tela; foco de teclado visível; sem animação quando o sistema pede movimento reduzido.
- **Teste:** clicar na lupa leva à tela de busca, e nela a lupa fica marcada.

```html
<a class="eb-topbar-search" routerLink="/busca" routerLinkActive="is-active" ariaCurrentWhenActive="page"
   aria-label="Busca" title="Busca">
  <span class="material-symbols-outlined" aria-hidden="true">search</span>
</a>
```

### Acesso a telas protegidas

- Use a autorização vigente da API tanto para mostrar menus e atalhos quanto para abrir uma rota. Durante a consulta de acesso, não renderize a tela protegida e mantenha a opção oculta.
- Ao negar acesso por endereço direto, favorito ou referência, use o alerta de atenção do portal e encaminhe a pessoa para uma tela permitida. Exemplo de permissão do WinThor: “Sua matrícula precisa da permissão Permitir estorno de conciliação na rotina 604.” Exemplo de configuração: “A central de parâmetros operacionais está desativada neste ambiente.”
- Se a aplicação não conseguiu consultar o acesso, mostre “Não foi possível confirmar seu acesso a esta tela. Tente novamente.” ao abrir a referência. Use a mensagem de permissão quando houver uma recusa confirmada.
- A conferência de cada ação e registro continua na API. Uma pessoa pode abrir a tela e ter acesso a somente parte de suas ações.

### Navegação: abrir detalhe e trocar de página

Regra obrigatória em toda tela web WinThor com tabela, card que abre informação ou paginação. A regra curta também está nas regras globais de trabalho; aqui fica o como fazer.

- **Abrir detalhe (linha de tabela, botão de card, item que abre informação):** quando o contêiner do detalhe aparecer na tela (já com o carregamento, `loading-skeleton-*`, para o usuário ver que está carregando), role até ele com `scrollIntoView({ behavior: 'smooth', block: 'start' })`. Com `prefers-reduced-motion: reduce`, use `behavior: 'auto'`. Dê ao contêiner `scroll-margin-top` igual à altura da navegação superior fixa, para o título não ficar escondido.
- **Foco no detalhe:** o título do detalhe recebe `tabindex="-1"` e `focus({ preventScroll: true })` logo depois da rolagem, para quem usa teclado ou leitor de tela continuar a partir do conteúdo aberto.
- **Detalhe em modal ou gaveta:** já abre visível; não role a página de fundo. O foco vai para o modal, como já é o padrão.
- **Detalhe expandido na própria linha ou no card (`card-expandable`, painel expansível):** role só o necessário para a área aberta ficar visível, com `block: 'nearest'`.
- **Trocar de página (`Próxima`, `Anterior`, número da página ou quantidade por página):** ao clicar, role até o topo da lista (o título do card da tabela, ou o cabeçalho da grade quando não houver título), e não até o topo da página: os filtros acima continuam no lugar. Faça a rolagem já com o carregamento da nova página na tela. O título da lista recebe o foco com `preventScroll`, porque o botão clicado fica no rodapé, fora da tela.
- **Teste:** cada tela coberta tem teste que confirma a rolagem e o foco no contêiner certo (por exemplo, espião em `scrollIntoView` e conferência de `document.activeElement`).

Exemplo Angular completo (detalhe e troca de página). O `injector` é obrigatório: `afterNextRender` chamado fora do construtor, num clique, precisa dele para saber a qual componente pertence. Protótipo navegável em `component_detail_navigation/code.html`.

```typescript
import { afterNextRender, Component, ElementRef, inject, Injector, signal, viewChild } from '@angular/core';

interface Item {
  id: number;
  nome: string;
}

@Component({
  selector: 'app-lista-detalhe',
  template: `
    <h2 #lista tabindex="-1" class="lista-titulo">Lançamentos</h2>
    @for (item of itens(); track item.id) {
      <button type="button" (click)="abrir(item)">{{ item.nome }}</button>
    }
    <button type="button" (click)="irParaPagina(pagina() + 1)">Próxima</button>
    @if (selecionado(); as item) {
      <section #detalhe class="detalhe">
        <h3 tabindex="-1" data-detalhe-titulo>{{ item.nome }}</h3>
      </section>
    }
  `,
})
export class ListaDetalheComponent {
  private readonly injector = inject(Injector);
  private readonly detalhe = viewChild<ElementRef<HTMLElement>>('detalhe');
  private readonly lista = viewChild<ElementRef<HTMLElement>>('lista');
  readonly itens = signal<Item[]>([]);
  readonly pagina = signal(1);
  readonly selecionado = signal<Item | null>(null);

  abrir(item: Item): void {
    this.selecionado.set(item);
    this.rolarAte(() => this.detalhe()?.nativeElement, '[data-detalhe-titulo]');
  }

  irParaPagina(numero: number): void {
    this.pagina.set(numero);
    // Carregar a página aqui; a rolagem acontece já com o carregamento na tela.
    this.rolarAte(() => this.lista()?.nativeElement);
  }

  private rolarAte(alvo: () => HTMLElement | undefined, foco?: string): void {
    afterNextRender(
      () => {
        const el = alvo();
        if (!el) return;
        const reduzir = matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: reduzir ? 'auto' : 'smooth', block: 'start' });
        const destino = foco ? el.querySelector<HTMLElement>(foco) : el;
        destino?.focus({ preventScroll: true });
      },
      { injector: this.injector },
    );
  }
}
```

### Cards que filtram

Regra obrigatória quando um bloco tem um conjunto de cards clicáveis que escolhem o que aparece abaixo (verificações, situações, unidades de negócio, tipos de pendência). Todos os conjuntos seguem o mesmo padrão, para o usuário reconhecer à vista que o card é um filtro.

- **Grade:** `eb-filter-cards`, que se ajusta à largura (cards de no mínimo 13rem, lado a lado até ocupar a linha).
- **Card:** `button type="button"` com a classe `eb-filter-card`, contendo título curto (`eb-filter-card-title`), número grande (`eb-filter-card-count`) e, se houver, o valor embaixo (`eb-filter-card-value`).
- **Escolhido:** `is-selected` e `aria-pressed="true"`, com borda e fundo de destaque. Passar o mouse destaca a borda. O foco de teclado fica visível.
- **Faixa e cor:** todo card tem a faixa de 4px à esquerda e o número na mesma cor. Azul (padrão) quando o card só informa (situação, unidade, total); `has-findings` (vermelho) quando mostra um problema que aconteceu; `is-ok` (verde) quando o problema não aconteceu (zero).
- **Números seguem os filtros de cima:** a quantidade e o valor de cada card contam só o que passa pelos filtros acima dele (período, busca, outros recortes), sem o próprio filtro dos cards, e mudam junto com eles. Card que zerou com os filtros continua na tela com zero e `is-ok`, para nunca mostrar uma quantidade e abrir uma lista vazia. Teste: aplicar um filtro de cima que esvazia um grupo e conferir o zero no card.
- **Comportamento:** clicar escolhe o filtro e leva a tela até o resultado. Clicar de novo no card escolhido tira o filtro. O botão "Limpar filtros" também tira.
- **Total que não filtra:** card que só mostra um número e não é clicável não usa `eb-filter-card`, para não parecer botão.
- **Teste:** cada conjunto confere que clicar escolhe, que clicar de novo tira o filtro e que o card escolhido tem `aria-pressed="true"`.

```html
<div class="eb-filter-cards" role="group" aria-label="Verificações">
  <button type="button" class="eb-filter-card has-findings is-selected" aria-pressed="true">
    <span class="eb-filter-card-title">Título pago duas vezes</span>
    <span class="eb-filter-card-count tabular-nums">3</span>
    <span class="eb-filter-card-value tabular-nums">R$ 1.250,00</span>
  </button>
  <button type="button" class="eb-filter-card is-ok" aria-pressed="false">
    <span class="eb-filter-card-title">Fornecedor sem cadastro</span>
    <span class="eb-filter-card-count tabular-nums">0</span>
  </button>
</div>
```

### Texto da consulta

A frase que diz a que período ou filtros o resultado se refere ("Solicitações criadas de 01/12/2026 a 12/12/2026.") fica num bloco próprio logo acima do resultado, nunca como texto solto na página: ícone `event`, borda, faixa azul à esquerda, fundo de superfície e o texto em destaque. Linhas extras sobre a origem dos dados (por exemplo, "Cópia da plataforma atualizada em 12/12/2026 08:09") entram no mesmo bloco, em cor secundária. Quando os filtros mudam depois da consulta, o aviso em `eb-alert-warning` vem logo abaixo.

```html
<div class="eb-consulted-note" role="note">
  <span class="material-symbols-outlined" aria-hidden="true">event</span>
  <div>
    <p class="eb-consulted-label">Solicitações criadas de 01/12/2026 a 12/12/2026.</p>
    <p class="eb-consulted-extra">Cópia da plataforma atualizada em 12/12/2026 08:09.</p>
  </div>
</div>
```

### Ações de anexos no detalhe

- **Por arquivo:** mostre **Abrir** e **Baixar anexo** juntos, na linha ou no bloco do arquivo. O nome fica visível, e o nome acessível das ações identifica o arquivo quando houver vários botões iguais. Quando o arquivo ainda não foi copiado, mostre o estado no lugar das ações.
- **No cabeçalho da seção:** mostre **Baixar anexos** quando a seção agrupa arquivos disponíveis. A ação baixa um ZIP com os arquivos daquele detalhe. Durante a preparação, mostre carregamento e impeça o duplo clique. Informe os nomes dos arquivos que falharam em caso de download parcial.
- Use botões secundários e permita a quebra de linha em telas estreitas. Imagens abrem no visualizador. O download mantém o arquivo original e as permissões da aplicação.

### Visualizador de imagens

Fotos de produtos e comprovantes em imagem usam o mesmo padrão de visualização. Ao clicar na miniatura ou em **Abrir comprovante**, abra um diálogo modal com título e botão **Fechar**, foco dentro do diálogo e retorno ao controle de origem ao fechar com Escape ou pelo botão.

- Abrir ajustado à área visível e exibir o zoom atual. Oferecer **Reduzir zoom**, **Aumentar zoom** e **Ajustar à tela**. Com a imagem ampliada, permitir arrastar com o mouse, deslizar por toque e rolar com as setas quando a área da imagem estiver focada. Os atalhos `+`, `-` e `0` alteram o zoom com foco na área da imagem.
- **Baixar imagem** entrega o arquivo original. **Abrir em nova aba** abre o mesmo arquivo com isolamento da aba de origem. Para arquivos protegidos, carregar com a autenticação da aplicação e usar uma URL temporária do navegador.
- Manter controles acessíveis em telas estreitas. Em falha de visualização, preservar as ações disponíveis para o arquivo carregado. Documentos como PDF seguem o visualizador do navegador.
- Protótipo em [Uploads e fotos](component_upload_photos/code.html). Referência Angular no Portal de Notas, em `src/app/shared/image-viewer`.

### Filtros no bloco da consulta

Regra obrigatória em toda tela com consulta (período ou outro critério) e filtros sobre o resultado.

- **Lugar:** os filtros ficam no mesmo card da consulta, junto do período, antes do botão Consultar. Não ficam embaixo do resumo ou do resultado.
- **Opções antes de consultar:** listas de opções (situação, status, tipo) vêm de valores conhecidos e aparecem já na abertura da tela; não dependem do resultado da primeira consulta. Campo cuja lista só existe depois da consulta vira campo de texto (por exemplo, "Nome ou código do fluxo").
- **Efeito:** filtro que só recorta o resultado já carregado vale na hora, sem consultar de novo. Filtro que muda o que vem do servidor (período, número exato) só vale ao clicar em Consultar, e a tela avisa que o formulário mudou desde a última consulta.
- **Limpar filtros:** botão secundário com o ícone `filter_alt_off`, logo à esquerda de Consultar. Os dois ficam juntos num grupo `eb-consult-actions`, à direita do rodapé do card; outras ações (Baixar Excel, Atualizar) ficam à esquerda, nunca entre os dois. Desabilitado quando nenhum filtro está preenchido; zera os filtros e mantém o período.
- **Atalhos no resultado:** quadros de resumo que filtram a lista (clicar no quadro) continuam valendo e mudam o mesmo filtro do bloco da consulta, que acompanha.
- **Teste:** conferir que os filtros estão dentro do formulário da consulta, que as listas têm opções antes de consultar, que "Limpar filtros" zera todos e que ele e Consultar estão juntos no mesmo grupo, nessa ordem.

```html
<form class="eb-form-grid" (ngSubmit)="consultar()">
  <label class="eb-field"><span class="eb-label">De</span><input class="eb-input" type="date" name="inicio" /></label>
  <label class="eb-field"><span class="eb-label">Até</span><input class="eb-input" type="date" name="fim" /></label>
  <label class="eb-field"><span class="eb-label">Situação</span>
    <select class="eb-input" name="situacao"><option value="">Todas</option><option value="ABERTO">Em aberto</option></select>
  </label>
  <label class="eb-field"><span class="eb-label">Buscar</span><input class="eb-input" type="search" name="busca" /></label>
</form>
<div class="eb-card-footer">
  <button class="eb-btn eb-btn-secondary" type="button">Baixar Excel</button>
  <div class="eb-consult-actions">
    <button class="eb-btn eb-btn-secondary" type="button" [disabled]="!temFiltros()" (click)="limparFiltros()">
      <span class="material-symbols-outlined" aria-hidden="true">filter_alt_off</span><span>Limpar filtros</span>
    </button>
    <button class="eb-btn eb-btn-primary" type="button" (click)="consultar()">Consultar</button>
  </div>
</div>
```

### Dados de outros sistemas (fora do WinThor)

Regra obrigatória em toda tela WinThor que mostre dado vindo de outra ferramenta (plataforma de despesas, cartão corporativo, marketplace, banco por API). O usuário precisa distinguir à vista o que é do WinThor e o que veio de uma integração.

- **Só nos lugares-chave:** o ícone marca onde começa o dado da ferramenta, sem se repetir. Um ícone por bloco: se o título já tem o ícone, o que está dentro dele não repete.
- **Leva o ícone (`eb-source-icon`):** o item do menu de navegação da tela da ferramenta (inclusive dentro de grupo suspenso); o título da tela ou da seção que trata da ferramenta ("Despesas na plataforma"); e, numa tela que mistura dados do WinThor e da ferramenta, o cabeçalho da coluna ou o rótulo do campo que traz o dado da ferramenta, uma vez.
- **Não leva o ícone:** cada valor, linha ou célula de uma coluna já marcada; o conteúdo de uma tela ou seção cujo título já tem o ícone; botões, totais, filtros, cartões de lista, mensagens de ajuda e texto corrido.
- **Badge com o ícone (`eb-badge eb-badge-source`):** só para um valor da ferramenta solto no meio de dados do WinThor, sem coluna ou título marcados. Exemplo: o selo `[✈ Viagens 2]` na coluna de situação de um movimento do WinThor, ou o número da solicitação dentro do detalhe de um título do WinThor.
- **Lista de opções nativa (`select`):** a opção não aceita ícone. O ícone vai no rótulo do campo, e o texto da opção cita a ferramenta pelo nome.
- **Um ícone por ferramenta, sempre o mesmo:** cada ferramenta tem um ícone Material Symbols fixo, registrado na tabela abaixo. Ferramenta nova: registrar aqui antes de usar; não reaproveitar o ícone de outra.
- **Acessibilidade:** o ícone é decorativo (`aria-hidden="true"`); o texto do badge, do rótulo ou do `title` nomeia a ferramenta, por exemplo `title="Dado da plataforma de viagens (não vem do WinThor)"`.
- **Não usar** para dado do próprio WinThor, nem só pela cor: o ícone e o texto são o que separa.
- **Teste:** cada tela coberta confere que o ícone aparece só nos lugares-chave (menu, título, cabeçalho ou rótulo, badge de valor solto), que não se repete dentro de um bloco já marcado e que os dados do WinThor não têm o ícone.

| Ferramenta (exemplo de uso) | Ícone Material Symbols |
|---|---|
| Plataforma de viagens e despesas (solicitações, reembolsos, comissões) | `flight` |

```html
<!-- Rótulo e coluna sobre a ferramenta -->
<th><span class="material-symbols-outlined eb-source-icon" aria-hidden="true">flight</span>Solicitação</th>

<!-- Valor da ferramenta solto entre dados do WinThor (sem coluna marcada) -->
<td>
  <span class="eb-badge eb-badge-source" title="Dado da plataforma de viagens (não vem do WinThor)">
    <span class="material-symbols-outlined" aria-hidden="true">flight</span>
    <span>14965</span>
  </span>
</td>
```

### Campos de detalhe (rótulo e valor)

Regra obrigatória para card ou painel de detalhe com vários pares rótulo e valor (por exemplo, o detalhe de um evento, de um título ou de uma solicitação).

- **Grade que ocupa a largura do card:** use `eb-detail-fields`, que distribui os campos em colunas que se ajustam à largura (`repeat(auto-fill, minmax(180px, 1fr))`). Não empilhe todos os campos numa lista de duas colunas (rótulo à esquerda, valor à direita) que deixa metade do card vazia.
- **Cada campo:** `eb-detail-field`, com o rótulo pequeno em cima (`dt`) e o valor em destaque embaixo (`dd`).
- **Texto longo** (histórico, descrição, observação): `eb-detail-field eb-detail-field-wide`, que ocupa a linha inteira.
- **Coluna lateral de metadados** (data, origem, quem fez): pode continuar ao lado, como hoje; a grade vale para o conteúdo principal.
- **Ordem:** do mais importante para o menos importante (resultado e valor primeiro; versões e códigos técnicos por último).
- **Celular:** a grade cai para uma coluna sozinha, sem regra extra.
- **Teste:** conferir que o contêiner usa `eb-detail-fields` e que o campo longo tem `eb-detail-field-wide`.

```html
<dl class="eb-detail-fields">
  <div class="eb-detail-field"><dt>Resultado</dt><dd>Conciliada</dd></div>
  <div class="eb-detail-field"><dt>Banco</dt><dd>Banco 10 · Caixa</dd></div>
  <div class="eb-detail-field"><dt>Valor</dt><dd class="tabular-nums">-R$ 1.250,00</dd></div>
  <div class="eb-detail-field"><dt>Transação</dt><dd class="tabular-nums">123456</dd></div>
  <div class="eb-detail-field eb-detail-field-wide"><dt>Histórico</dt><dd>Pagamento de fornecedor</dd></div>
</dl>
```

### Recipient Input (destinatários com sugestões)

Campo de e-mails em etiquetas (Para e Cópia) com sugestões da própria aplicação. Nasceu no portal de fluxo de caixa: a sugestão do navegador aparecia com nomes soltos e, ao clicar, não preenchia o campo, porque o campo transforma o texto em etiqueta ao perder o foco.

- **Etiquetas:** Enter, vírgula, ponto e vírgula ou Tab adicionam; colar uma lista adiciona todos; × remove; Backspace com o campo vazio remove a última; endereço em minúsculas.
- **Validação:** formato, repetidos, limite do campo e mesmo endereço em Para e Cópia; mensagem abaixo do campo (`role="alert"`, cor `danger`, 13px); o texto digitado fica para correção.
- **Sugestões:** até 6 endereços já usados na aplicação que contêm o texto digitado, sem os que já estão neste campo ou no outro. Lista logo abaixo da caixa (4px), largura da caixa, sobre o conteúdo, rolagem a partir de 14rem, sombra `0 8px 24px` suave. Item ativo ou sob o mouse em `brand-soft` com texto `brand-navy`.
- **Escolha:** clique tratado no `mousedown` com `preventDefault` (o campo não perde o foco antes), ou ↑ ↓ + Enter; a sugestão vira etiqueta na hora. Esc fecha a lista até a próxima tecla.
- **Acessibilidade:** campo `role="combobox"`, `aria-autocomplete="list"`, `aria-expanded`, `aria-controls`, `aria-activedescendant`; lista `role="listbox"`; itens `role="option"` com `aria-selected`.
- **Origem das sugestões:** decidida pela aplicação (por exemplo, e-mails dos cadastros de envio); se a fonte falhar, o campo funciona sem sugestões. `autocomplete="off"` e `spellcheck="false"` no campo.
- **Sem classes novas no pacote:** os estilos ficam na aplicação, como no Rich Text Editor; o protótipo mostra os valores de referência.


## Contratos de implementação — v1.2.0

Os nomes de catálogo do Stitch (`data-component-id`) não são classes CSS. O pacote distribui SCSS; exemplos Angular e protótipos não são uma biblioteca compilada.

| Identificador / regra | Classes reais / comportamento |
|---|---|
| Superfície semântica clara | `.eb-semantic-light` junto de `.eb-badge-*` ou `.eb-alert-*`; variante localizada, sem tema global |
| `loading-skeleton-table` | `.eb-table-wrap`, `.eb-table`, `.eb-skeleton-table`, `.eb-skeleton` |
| `loading-skeleton-card` | `.eb-card`, `.eb-skeleton-card`, `.eb-skeleton` |
| `loading-spinner` | `.eb-spinner` |
| `card-kpi` | `.eb-card`, `.eb-card-kpi`, `.eb-kpi-value`, `.eb-kpi-support` |
| `button-form-pair` | `.eb-card-footer`, `.eb-btn`, `.eb-btn-primary`, `.eb-btn-secondary` |
| `filter-mode-selector` | `.eb-field`, `.eb-label`, `.eb-select`, `.eb-input`; um modo e um valor ativo |
| Labels fixos | `.eb-field`, `.eb-label`; label associado por envolvimento ou `for`/`id` |
| `checkbox-accessible` | `.eb-checkbox` no label com input nativo; sem handler de clique no contêiner |
| Safe Triangle | Comportamento opcional em `top-nav-bar`, sem nova classe CSS |

- Safe Triangle não muda a abertura padrão por clique. Só a opção explícita por ponteiro usa posição anterior e cantos superiores do submenu inferior; a tolerância é limitada a aproximadamente 300 ms e termina ao sair do triângulo.
- Carregamento usa atraso de 1 s no comportamento, cancelado ao concluir, falhar, reiniciar ou destruir. Resultado vazio é terminal. Não há serviço global nem interceptor.
- Skeleton e spinner respeitam movimento reduzido. Blocos decorativos ficam fora da árvore acessível; região usa `aria-busy` e uma mensagem de status.
- `.eb-semantic-light` requer um fundo claro semântico explícito; não aplicar a botões de fundo escuro nem ao toast escuro. Textos e links internos herdam a cor escura. Medir contraste pelas cores computadas (mínimo 4,5:1).
- KPI usa `headline-lg` (24/32/700) e `headline-lg-mobile` (20/28/700) no principal, `body-sm` (12/16/400) no complemento. `.eb-total-value` permanece intacta.
- Cancelar/Voltar usam `type="button"`. Nenhuma composição redefine o login ou o hover homologado de Entrar, Sair, Remover e Excluir.
- Seletor de modo é exclusivo somente quando a regra de negócio assim exigir; mudar modo limpa o valor anterior. Buscas combinadas continuam permitidas.
- Checkbox: alvo nativo 24×24 px à esquerda, primeira linha do texto, label clicável, foco por teclado e disabled nativo. Não aninhar outros controles interativos no label.


### Critérios de aceite de composição

- `.eb-main` pertence ao shell; não duplicar seu padding em páginas que já possuem espaçamento externo. Cards do mesmo nível devem compartilhar bordas laterais.
- Comparar geometrias equivalentes com tolerância de até 1 px: altura, raio, bordas, alinhamento vertical, padding e distância entre label, campo e ajuda. Não impor igualdade a variantes deliberadamente diferentes (por exemplo, campos compactos).
- Conferir hierarquia e quebra de ações, legibilidade de valores financeiros e rolagem interna de tabelas. Não truncar valores para eliminar overflow.
- Skeleton e conteúdo previsto devem reservar geometria compatível. Quantidade de registros ou texto ainda desconhecidos podem exigir crescimento posterior.
- Ausência de overflow horizontal não substitui inspeção visual nem aceite humano.

## Foco em listas com rolagem

Use `eb-focus-inset` no controle que recebe foco dentro da lista. O contorno de 2 px fica para dentro do botão, de modo que as bordas do contêiner rolável não cortem a indicação ao navegar por Tab. Exemplo: uma opção de tutorial na Central de Ajuda. Mantenha o mesmo tom de foco dos demais controles (`--brand-focus`).

```html
<button type="button" class="eb-btn eb-btn-secondary eb-focus-inset">Conhecer a tela</button>
```

## Tutorial guiado

**CONFIRMADO no piloto.** A pessoa abre o tutorial quando quiser. O balão destaca o item da tela e explica a ação em texto curto. O título usa 16 px com peso 600, a instrução usa 14 px com entrelinha de 20 px e o progresso usa 12 px. Continuar e Concluir usam o botão primário. Anterior usa uma ação discreta. O botão de fechar usa × com nome acessível **Sair do tutorial**. Ambos têm foco visível. [Protótipo](component_guided_tour/code.html)

| Classe | Uso |
|---|---|
| `eb-tour` | Superfície do balão com borda, largura responsiva e espaçamento. |
| `eb-tour-title` e `eb-tour-description` | Título curto e instrução. Texto longo rola dentro da área da instrução. |
| `eb-tour-footer`, `eb-tour-progress` e `eb-tour-actions` | Contador em texto, por exemplo **Passo 2 de 3**, e ações que se reorganizam em largura estreita. |
| `eb-tour-secondary` e `eb-tour-close` | Variações de `eb-btn` para Anterior e Sair. |
| `eb-tour-status` | Mensagem da etapa, por exemplo **Aguarde a resposta da tela**. Use um anúncio acessível para mudanças de estado. |

A aplicação posiciona o balão perto do item e controla os eventos, o foco, a sobreposição e a permissão de interação. No piloto, a sobreposição usa opacidade 0,48 e a margem do destaque é 5 px. O passo explicativo libera os controles do balão. No passo de ação, libere também apenas os controles previstos. Ao sair, encerre a ajuda e devolva o foco ao acionador quando ele continuar visível.

```mermaid
flowchart LR
    A["Pessoa escolhe abrir a ajuda"] --> B["Balão mostra o passo e o progresso"]
    B --> C{"O passo exige uma ação?"}
    C -->|Sim| D["Pessoa interage com o controle liberado"]
    C -->|Não| E["Pessoa escolhe Continuar"]
    D --> E
    E --> F{"A ação necessária foi confirmada?"}
    F -->|Sim| G["Abrir próximo passo ou concluir"]
    F -->|Não| B
    B -->|Sair| H["Encerrar e devolver o foco"]
```

A conferência da aplicação das classes no motor de tutoriais fica em [PENDENTE (Q-002)](QUESTOES_EM_ABERTO.md#q-002).

## Abas de navegação interna

Quando uma mesma tela oferece duas ou mais visões complementares (por exemplo, **Visão consolidada** e **Movimentos detalhados**), use o componente de abas `.eb-tabs` com botões `.eb-tab`.

- O contêiner usa `role="tablist"` e `aria-label` descrevendo o grupo de visões, com borda inferior contínua (`1px solid var(--border)`) e quebra de linha automática em telas estreitas.
- Cada opção é um `<button type="button" role="tab" class="eb-tab">` com ícone `material-symbols-outlined` (`aria-hidden="true"`) seguido do rótulo em `<span>`.
- A aba selecionada recebe `aria-selected="true"`, texto em `--brand-navy` e barra inferior de destaque de `3px` na mesma cor; o foco de teclado usa contorno `--brand-focus`.
- Ao trocar de aba, cancele qualquer consulta em andamento da aba anterior para evitar que uma resposta antiga sobrescreva a nova visão.
