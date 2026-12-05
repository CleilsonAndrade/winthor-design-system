# Guia de Engenharia e Design System: Enterprise B2B
**Destinado a:** Desenvolvedores Backend / Fullstack construindo interfaces em Angular com auxílio de Inteligência Artificial.

---

## 1. Visão Geral e Contexto de Negócio

Este Design System padroniza as aplicações web do ecossistema ERP corporativo. Como desenvolvedor backend, você desenvolve os endpoints REST/GraphQL de regras fiscais, propostas comerciais e análise de crédito, e conta com IAs para acelerar a criação das interfaces em Angular.

Com este documento e os componentes padronizados em `/workspace/components/`, você pode orientar qualquer IA com regras claras e objetivas, evitando interfaces inconsistentes ou com código CSS duplicado.

---

## 2. Padrão Arquitetural de Telas (Card-Sequential Workspace)

Todas as ferramentas corporativas compartilham o mesmo layout base:
1. **Top Bar Institucional (App Shell do Portal — Padrão Oficial):**
   - À esquerda: ícone e nome do sistema (`Portal de Importação`, `Portal Comercial`, `Portal de Análise de Crédito`).
   - No centro: 3 a 5 grandes categorias agrupando as telas do portal. Categorias com múltiplas telas abrem um **menu suspenso (dropdown)** limpo ao clicar, mantendo 100% da largura da página livre para tabelas densas.
   - À direita: ações de navegação do usuário (`Administrar Acessos`) e botão `Sair` (com hover vermelho e texto branco).
2. **Page Header:**
   - Título da área de trabalho e breve subtítulo descritivo (sem badges de "Sessão autenticada").
3. **Fluxo em Passos Enumerados (Cards Sequenciais):**
   - Cada etapa do fluxo do usuário é encapsulada em um `<section class="filter-card">` ou `<article class="card">`.
   - Cabeçalho padronizado:
     - `step`: rótulo em caixa alta e tamanho menor (`1. PRAÇA`, `2. DEPARTAMENTO`, `3. PRODUTO`).
     - `h3`: título descritivo do passo.
     - `support`: explicação opcional em texto cinza neutro.
     - `counter` (à direita): badge indicando quantos itens foram selecionados (`3 selecionada(s)`).
4. **Painéis de Ação e Totais:**
   - Botões principais de consulta (`Consultar catálogo`, `Calcular item`, `Gerar prévia`) sempre em azul institucional (`#214F78`).
   - Botões de entrada, saída ou ação efetiva (`Entrar`, `Sair`, `Remover`, `Excluir`) mantêm a aparência padrão em repouso e aplicam hover vermelho com texto branco (`hover:bg-danger hover:text-white hover:border-danger`).
   - Grid de totalizadores fiscais/financeiros em fundo cinza sutil (`#EEF2F5`) com `tabular-nums`.
5. **Rodapé Obrigatório (Telas Internas):**
   - Todas as telas internas devem terminar com um rodapé centralizado: `<footer class="text-center">Nome do Sistema · Nome do Módulo</footer>` (ex.: `Portal de Análise de Crédito · Consulta e comunicação`).
   - **Exceção:** Na tela de Login, o rodapé com o nome do sistema não deve aparecer.
6. **Padrão da Tela de Login:**
   - Card único centralizado (`max-w-[28rem]`, padding `2.25rem`, `rounded-lg`), com eyebrow, título, subtítulo, campos `Usuário` e `Senha` (`rounded` 12px) e botão `Entrar` (`rounded` 12px).

---

## 3. Guia de Cores e Tokens Semânticos

| Papel | Hex | Classe Tailwind | Onde Usar |
| :--- | :--- | :--- | :--- |
| **Primary** | `#214F78` | `bg-light-primary` / `text-light-primary` | Botões principais, cabeçalhos de ação e destaques de marca. |
| **Primary Hover** | `#183E60` | `hover:bg-light-primary-hover` | Estado de foco e clique de botões primários. |
| **Focus / Accent** | `#35658F` | `border-brand-focus` / `text-brand-focus` | Contorno de cards ativos, foco em campos e rótulos de passos. |
| **Soft Blue** | `#EDF3F8` | `bg-brand-soft` | Fundo de itens selecionados, badges de contador e chips. |
| **Background** | `#F4F6F8` | `bg-light-background` | Fundo global da aplicação (`body` / `.workspace-page`). |
| **Surface** | `#FFFFFF` | `bg-light-surface` | Superfície dos cartões, tabelas e modais. |
| **Surface Variant** | `#EEF2F5` | `bg-light-surface-variant` | Cabeçalho de tabelas, painel de totais e inputs desabilitados. |
| **Border** | `#DFE4E8` | `border-border` | Divisores, contorno de inputs e bordas de cartões padrão. |
| **Text Primary** | `#172433` | `text-light-on-surface` | Textos principais, títulos e valores consolidados. |
| **Text Muted** | `#657282` | `text-text-muted` | Instruções de ajuda, códigos auxiliares e placeholders. |
| **Success** | `#2E7252` | `text-success` / `bg-success-bg` | Pedido liberado, estoque disponível e cálculo concluído. |
| **Warning** | `#9A6700` | `text-warning` / `bg-warning-bg` | Aviso financeiro indicativo, pedido sem figura tributária. |
| **Danger** | `#8F2929` | `text-danger` / `bg-danger-bg` | Pedido bloqueado, crédito reprovado, hover de `Sair`/`Remover`. |

---

## 4. Tipografia e Numéricos

- **Fonte Única:** `Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif` em todos os textos, tabelas, códigos e valores monetários.
- **Alinhamento Numérico:** Utilize `tabular-nums` em colunas de tabelas e valores (ex.: Preço Bruto, IPI, ICMS, ST, Total NF).
- **Inputs Numéricos/Decimais:** Oculte sempre as setas nativas (`::-webkit-inner-spin-button`, `::-webkit-outer-spin-button` e `appearance: textfield`).

---

## 5. Como instruir uma IA para criar novas telas em Angular

Ao pedir para uma IA gerar um novo componente ou tela no seu projeto, copie e cole o seguinte prompt base:

```text
Você é um desenvolvedor frontend Angular sênior.
Siga estritamente o Design System Enterprise B2B:
- Use exclusivamente a fonte Inter em toda a aplicação, com `tabular-nums` para valores monetários e numéricos.
- Use os estilos SCSS oficiais e as classes eb-* documentadas no README. Os protótipos legados usam Tailwind com tokens equivalentes; Tailwind não é dependência obrigatória do pacote.
- Organize o layout em cartões sequenciais numerados (<section class="p-6 bg-white border border-border rounded-md mb-4">).
- Utilize bordas curvadas no padrão Apple: botões e inputs devem usar `rounded` (12px) e cards `rounded-md` (14px).
- Em inputs numéricos/decimais (type="number"), oculte as setas nativas com CSS (`appearance: textfield` e `::-webkit-inner-spin-button`).
- Nunca exiba termos técnicos na interface (nomes de tabelas, colunas de banco, API, backend, ERP) nem badges de "Sessão autenticada".
- Botões de entrada, saída ou ação efetiva (como "Entrar", "Sair", "Remover", "Excluir") mantêm a aparência padrão em repouso e ficam vermelhos com texto branco apenas no hover (`hover:bg-danger hover:text-white hover:border-danger`).
- Sempre inclua um rodapé discreto e centralizado no final das telas internas com o nome do sistema e módulo (`<footer class="text-center">Nome do Sistema · Módulo</footer>`). Não inclua rodapé na tela de login.
- Utilize a hierarquia: <p class="text-xs uppercase font-bold text-brand-focus">1. PASSO</p> <h3>Título</h3>.
- Em tabelas e valores numéricos/fiscais (R$), utilize `tabular-nums` com alinhamento à direita.
- Para status operacionais, utilize badges arredondadas com bolinha indicadora (verde: Liberado, azul: Faturado, vermelho: Bloqueado).
- Botões primários: h-10 px-4 bg-light-primary text-white rounded font-semibold hover:bg-light-primary-hover.
- Botões secundários: h-10 px-4 bg-white text-light-primary border border-border rounded font-semibold hover:bg-brand-soft.
- Ações vizinhas (ex.: "Consultar anexos" e "Consultar títulos do embarque"): use `flex-wrap gap-3` para manter espaçamento uniforme na quebra de linha.
- Filtros e busca de cadastro: use `<select>` para catálogos (Filial, Porto) com opções abrangentes ("Todos os fornecedores", "Qualquer pedido") e busca de fornecedor com placeholder "Código ou nome" exibindo resultados selecionáveis logo abaixo.
- Painéis expansíveis e tabelas: permita quebra de textos longos na célula (`break-words`) e empilhe múltiplas pendências com `gap-1.5`.
- Uploads e fotos: use `<button type="button">` nativo para abrir o seletor por clique/Enter/Espaço com foco visível, mostrando formatos aceitos, seleção múltipla e progresso/sucesso/erro por arquivo (identifique filas simuladas como demonstração).
- Paginação: documente as duas variantes — total conhecido (`Página X de Y` + faixa) e apenas próxima página (`Página X`), com quantidade por página, `Anterior`/`Próxima` (estados desabilitados) e alcance explícito (`Baixar Excel da página`, `Aplicar aos selecionados nesta página`).
- Navegação superior: mantenha o indicador deslizante na categoria da subtela ativa mesmo ao abrir/fechar outros menus, movendo-o apenas ao selecionar uma subtela, com foco visível por teclado e `@media (prefers-reduced-motion: reduce)`.
- Campos de entrada (inputs): h-10 px-3.5 bg-white border border-border rounded text-sm focus:border-brand-focus focus:ring-1 focus:ring-brand-focus.
```

---

## 6. Componentes Reutilizáveis no Pacote

No pacote exportado do Stitch, os dez arquivos completos de componentes ficam organizados nas pastas `component_<nome>/code.html` (correspondentes aos arquivos-fonte em `components/`):
- `component_alert/code.html` (`components/alert.html`): Banners informativos, avisos financeiros, erros críticos, alerta flutuante (toast) e lista compacta de avisos.
- `component_badge/code.html` (`components/badge.html`): Badges de status operacional e contadores numéricos de filtros.
- `component_button/code.html` (`components/button.html`): Botões primários, secundários, botões de saída/remover, botões com ícone e grupo de ações com quebra uniforme (`Consultar anexos`, `Consultar títulos do embarque`).
- `component_card/code.html` (`components/card.html`): Cartões de passos enumerados, cards de montagem com rodapé, tiles clicáveis e painel expansível com ícone e indicador.
- `component_input_field/code.html` (`components/input-field.html`): Campos de texto, validação junto ao campo, busca com ícone, numéricos sem setas, listas de catálogo (Filial, Porto, Pedido) e busca de fornecedor (`Código ou nome`) com lista selecionável.
- `component_table/code.html` (`components/table.html`): Tabela padrão, catálogo interativo e tabela operacional completa (título, referência, descrição longa com quebra, foto, situação e múltiplas pendências).
- `component_upload_photos/code.html` (`components/upload-photo.html`): Seletor com botão nativo acessível por teclado (clique, Enter e Espaço), formatos aceitos, seleção múltipla, progresso/sucesso/erro por arquivo (fila de demonstração) e estados de foto.
- `component_pagination/code.html` (`components/pagination.html`): Duas variantes de paginação (`known-total` com `Página X de Y` e `next-only` com `Página X`), estados desabilitados e ações com alcance na página.
- `component_navigation/code.html` (`components/navigation.html`): Barra superior com indicador deslizante vinculado à subtela ativa, navegação por teclado (`Tab`, `Enter`/`Espaço`, `Escape`) e suporte a `prefers-reduced-motion`.
- `component_rich_text_editor/code.html` (`components/rich-text-editor.html`): Editor da mensagem de e-mail com formatação, listas, tabela e imagens embutidas.

---

## 7. Cenários Operacionais Padronizados (Guia de Composição)

1. **Ações e espaçamento:** Use `gap-3` (`12px`) com `flex-wrap` entre botões vizinhos (`Consultar anexos` e `Consultar títulos do embarque`), `gap-4` (`16px`) em grids de filtros, `gap-6` (`24px`) entre painéis e `gap-1.5` (`6px`) em listas compactas de avisos.
2. **Filtros e busca de cadastro:** Distribua filtros em múltiplas linhas quando necessário; use `<select>` para catálogos (Filial, Porto) com opções abrangentes (`Todos os fornecedores`, `Qualquer pedido`) e busca de fornecedor (`Código ou nome`) exibindo resultados selecionáveis logo abaixo.
3. **Painéis expansíveis e tabelas:** Estruture painéis expansíveis com cabeçalho (`p-6`), ícone, título e seta de estado; em tabelas operacionais, garanta quebra de textos longos dentro da célula (`break-words`) e empilhe múltiplas pendências com `gap-1.5`.
4. **Uploads, fotos e feedback:** Use `<button type="button">` nativo para abrir o seletor com clique, `Enter` ou `Espaço` e `focus-visible`; exiba progresso, sucesso e erro por arquivo (identificando filas simuladas como demonstração), estados de foto (carregando, sem foto, ampliação), toast flutuante e erro junto ao campo.
5. **Paginação:** Suporte duas variantes — total conhecido (`Página X de Y` + faixa) e apenas próxima (`Página X`) — com seletor por página, `Anterior`/`Próxima` (estados desabilitados) e alcance explícito (`Baixar Excel da página`, `Aplicar aos selecionados nesta página`).
6. **Navegação superior (Lei de Fitts):** Aplique alvos clicáveis amplos (`min-h-[40px] px-4 py-2` nos gatilhos e `w-full min-h-[40px]` nos itens do menu), barra fixa no topo (`sticky top-0`) e abertura do menu logo abaixo do gatilho (`mt-1.5`) para minimizar distância e erro de apontamento. Abrir ou fechar um menu preserva o indicador deslizante na categoria da tela atual; selecionar uma subtela move o indicador e o mantém após fechar o menu, com navegação por teclado e respeito a `prefers-reduced-motion: reduce`.


## Composições da v1.2.0

Consulte [os exemplos SCSS e Angular](componentes_angular_kit_completo.md#10-composições-scss--v120)
e [carregamento](component_loading/code.html). Labels ficam acima dos campos;
placeholders exemplificam formato. Use um seletor apenas para modos exclusivos,
limpando o valor na troca. Ações de formulário usam primária preenchida e secundária
vazada com `type="button"` para Cancelar/Voltar. KPI não modifica os totalizadores.

Safe Triangle é uma opção por mouse do exemplo de navegação, com cálculo geométrico
e tolerância máxima de 300 ms; clique continua padrão. A variante semântica clara
é explícita e local, sem mecanismo global de Dark Mode. Não aplique os novos contratos
indiscriminadamente a consumidores existentes. Os estilos novos não requerem Tailwind.
