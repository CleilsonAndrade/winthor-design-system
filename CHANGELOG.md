# Changelog — WinThor Design System

## [2.5.0] — 2026-12-19

- **Regra:** toda lista que cresce com os dados tem paginação, inclusive em detalhe e aba; isenção só para tabela de tamanho fixo ou lista curta de um registro, escrita na tabela com `data-sem-paginacao="motivo"`.
- **Verificador das telas:** nova regra "Paginação de listas" (configurável em `paginacao`), que reprova tabela montada por `@for` sem o componente de paginação no bloco e sem isenção com motivo.

## [2.4.1] — 2026-12-19

- **Verificador das telas:** passa a conferir também o template escrito dentro do componente (`template:` no `.ts`), que antes ficava de fora das duas regras.

## [2.4.0] — 2026-12-19

- **Verificador das telas (`tools/verificar-telas.mjs`):** lê todos os templates de uma aplicação e confere a ajuda em balão (❓) e a notificação de erros. Vai junto no pacote, então cada aplicação roda o da versão que instalou. Modo relatório por padrão; `--exigir` reprova o CI. Configuração opcional em `design-system.verificacao.json`. Sem dependências.
- **Ajuda em balão (❓) em toda tela:** o ❓ passa a ir no título de toda tela, no título de todo bloco (inclusive detalhe, formulário, prévia e janela) e em todo indicador, além dos termos que geram dúvida; no card clicável fica no canto, fora do botão; a aplicação valida todas as telas num teste único.
- **Notificação flutuante global:** toda mensagem de erro da tela (falha, recusa de permissão da API e validação ao consultar ou salvar) abre também a notificação, por um mecanismo único na aplicação; a mesma mensagem já aberta só reinicia o tempo. No campo de filial, a recusa vai para a notificação de erro e a falha da lista para a de atenção.
- **Campo de filial e de empresa:** sempre lista suspensa (`eb-select`) com só as filiais liberadas para a matrícula na rotina 131, opção vazia "Todas as filiais liberadas", estados de carregamento e falha, um componente único na aplicação e a API conferindo a liberação em cada consulta.
- **Abas de navegação interna (`.eb-tabs` / `.eb-tab`):** formalizado o padrão de abas com ícone `material-symbols-outlined`, indicador inferior em `--brand-navy`, `role="tablist"`/`role="tab"`/`aria-selected` e foco acessível.

## [2.3.0] — 2026-12-13

- **Foco em listas com rolagem** — a classe `eb-focus-inset` mantém o contorno dentro da opção, como na Central de Ajuda.

## [2.2.0] — 2026-12-13

- **Tutorial guiado:** classes visuais `eb-tour-*`, protótipo e regra de interação baseados no balão aprovado no piloto.

## [2.1.0] — 2026-12-12

### Regras novas
- **Ajuda em balão (❓):** ❓ ao lado de termos do negócio, com balão que abre pelo mouse, teclado e toque; `role="button"` para não roubar o `<label>`; balão fixo para não ser cortado; textos a partir do glossário.
- **Leitura de documento:** por cima da tela (camada com quadro central, foco no cancelar, Esc cancela); folha e lupa enquanto um arquivo é lido de verdade, ✓ ou ✗ pelo resultado real, texto de progresso ao lado, parada com movimento reduzido.
- **Badges lado a lado:** `eb-badge` com `vertical-align: middle` e ícone com 14 px de altura, para badges com e sem bolinha ou ícone ficarem na mesma linha e altura; não corrigir tela por tela.
- **Atalho de busca no topo:** só a lupa (botão redondo `eb-topbar-search`), nunca um campo de digitar no topo, que aperta o menu; fundo `--brand-soft` e lupa `--brand-navy` parado, `--brand-navy` com lupa branca ao passar o mouse e na tela de busca (`is-active`, `aria-current="page"`).
- **Cards que filtram:** os números seguem os filtros de cima, sem o próprio filtro dos cards; card que zerou fica com zero e `is-ok`.
- **Filtros no bloco da consulta:** "Limpar filtros" (ícone `filter_alt_off`) fica logo à esquerda de Consultar, os dois juntos no grupo `eb-consult-actions` à direita do rodapé; outras ações ficam à esquerda.
- **Texto da consulta:** período e origem dos dados num bloco `eb-consulted-note` (ícone, borda, faixa azul), nunca soltos na página.
- **Cards que filtram:** todo conjunto de cards clicáveis que escolhem o que aparece abaixo usa a grade `eb-filter-cards` e o botão `eb-filter-card` (título, número grande, valor), com o escolhido em destaque (`is-selected`, `aria-pressed`), faixa em todo card: azul quando só informa, vermelha (`has-findings`) com problema, verde (`is-ok`) sem problema e clicar de novo para tirar o filtro. Total que não filtra não usa esse visual.
- **Filtros no bloco da consulta:** em tela com consulta e filtros, os filtros ficam no card da consulta, antes de Consultar, com as opções disponíveis antes da primeira consulta e o botão "Limpar filtros"; filtro que só recorta o resultado vale na hora; quadros de resumo que filtram continuam valendo e mudam o mesmo filtro.
- **Dados de outros sistemas (fora do WinThor):** o ícone da ferramenta vai só nos lugares-chave: item de menu, título da tela ou seção e, em tela que mistura WinThor e ferramenta, o cabeçalho da coluna ou o rótulo do campo, uma vez. Não se repete em cada valor, linha, botão, total, filtro ou mensagem, nem dentro de bloco cujo título já tem o ícone. O badge `eb-badge-source` fica para valor da ferramenta solto no meio de dados do WinThor.
- **Campos de detalhe (rótulo e valor):** card de detalhe com vários campos usa a grade `eb-detail-fields` (colunas que se ajustam à largura), com rótulo em cima e valor embaixo, e texto longo em `eb-detail-field-wide`; não empilhar tudo em duas colunas que deixam metade do card vazia.

### Estilos
- Novas classes `eb-help`, `eb-help-icon`, `eb-help-balloon`, `eb-doc-reading` (estados `is-reading`, `is-success`, `is-error`), `eb-topbar-search`, `eb-consult-actions`, `eb-consulted-note`, `eb-consulted-label`, `eb-consulted-extra`, `eb-filter-cards`, `eb-filter-card`, `eb-filter-card-title`, `eb-filter-card-count`, `eb-filter-card-value`, `eb-badge-source`, `eb-source-icon`, `eb-detail-fields`, `eb-detail-field` e `eb-detail-field-wide`.

### Validação
- Verificador de Markdown e compilação do SCSS. Protótipo em `code.html` e teste no navegador destas duas regras pendentes (Playwright e Chromium indisponíveis neste ambiente, Q-001).

## [2.0.0] — 2026-12-09

### Alterações
- Regra e SCSS para ocultar o marcador triangular nativo de todos os elementos `details/summary`. Consumidores que usam esses elementos devem oferecer um controle próprio, acessível por teclado, para indicar e acionar a expansão.
- Padrões de seleção com sugestão editável, escolha manual entre várias correspondências, seleção múltipla explícita e tabela de revisão com colunas proporcionais ao conteúdo.
- Botões de exclusão usam as cores do botão Sair e o ícone `delete`. Consultas e abertura de sugestões usam o ícone `search` acompanhado de texto.
- Protótipo de exclusão atualizado para o estado neutro com hover vermelho.
- Criados o glossário e o registro de questões em aberto. Exemplos públicos usam dados genéricos.

### Compatibilidade
- Esta versão altera a aparência de expansores nativos em todas as aplicações que carregam o SCSS. Revise os usos de `details/summary` e forneça controles próprios conforme a especificação antes de atualizar o pacote.

### Validação
- Verificador de Markdown aprovado e compilação SCSS validada com Sass 1.97.3.
- Testes de navegador e conferência visual pendentes porque Playwright e Chromium não estão disponíveis neste ambiente (Q-001).

## [1.3.3] — 2026-12-06

### Documentação
- Exemplo Angular da seção **Navegação: abrir detalhe e trocar de página** passa a ser um componente completo (`ListaDetalheComponent`), com a declaração do `injector` (`private readonly injector = inject(Injector);`), sem a qual `afterNextRender` chamado num clique não funciona, e com a troca de página além da abertura do detalhe.
- Novo protótipo `component_detail_navigation/code.html` (`detail-navigation-demo`): linha que abre o detalhe, paginação no rodapé que volta ao título da lista, foco e movimento reduzido. Dados fictícios.

### Testes
- Teste no Chromium do protótipo, com e sem movimento reduzido: rolagem até o detalhe e até o título da lista, foco no título certo, lista logo abaixo da barra fixa e filtros no lugar.
- Teste que compila o exemplo Angular com templates estritos e confere a declaração do `injector`.

### CI
- Novo `.github/workflows/ci.yml`: o verificador de Markdown (`tools/verificar_markdown.py`) roda a cada push. Os testes do Design System continuam locais, porque dependem do Angular, do Sass e do Playwright já instalados num projeto.

## [1.3.2] — 2026-12-06

### Documentação
- Nova seção **Navegação: abrir detalhe e trocar de página** em `enterprise_b2b_design_system.md`: clicar numa linha de tabela, num botão de card ou em item que abre informação rola até o conteúdo aberto (suave, respeitando `prefers-reduced-motion`, com `scroll-margin-top` e foco no título); modal e gaveta não rolam o fundo; expansão na linha rola só o necessário; trocar de página (inclusive a quantidade por página) rola até o topo da lista, não da página, com foco no título da lista. Exemplo Angular e exigência de teste. A paginação aponta para a seção. Sem mudança no SCSS nem nos protótipos.

## [1.3.1] — 2026-12-06

### Documentação
- Nova seção **E-mails do portal** em `enterprise_b2b_design_system.md`: assinatura única no fim de todo e-mail (cid no envio, data: na prévia, aviso quando não há), prévia obrigatória em todo lugar que envia (iframe com `sandbox=""`, some quando o formulário muda) e dados com mais de um campo em tabelas com estilo em linha (cabeçalho azul, valores à direita, negativos em vermelho, total em destaque). Sem mudança no SCSS nem nos protótipos.

## [1.3.0] — 2026-12-06

### Adicionado
- Componente **Recipient Input** (destinatários com sugestões): especificação em `enterprise_b2b_design_system.md` e protótipo `component_recipient_input/code.html` com etiquetas, sugestões abertas, erro e demonstração funcional (clique, ↑ ↓ + Enter, Esc). Sem classes novas no SCSS: estilos ficam na aplicação, como no Rich Text Editor. Teste no Chromium cobre clique, teclado, Esc e etiqueta repetida.

### Corrigido
- Navegação: o item atual do submenu deixava o texto em `label-md` (12px) enquanto os demais usavam `body-md` (14px); ao selecionar, o rótulo mudava de tamanho e podia quebrar linha. Agora mantém `body-md` e só muda fundo, cor e peso. Itens com `whitespace-nowrap` e submenu com `min-w-60 w-max`. Regra registrada na especificação e coberta por teste.

## [1.2.0] — 2026-12-05

### Adicionado
- Nove classes SCSS aditivas: `eb-semantic-light`, `eb-skeleton`, `eb-skeleton-table`, `eb-skeleton-card`, `eb-spinner`, `eb-card-kpi`, `eb-kpi-value`, `eb-kpi-support` e `eb-checkbox`.
- Protótipo de carregamento e exemplos Angular com atraso de 1 s, cancelamento, proteção contra respostas antigas e finalização em sucesso, erro e vazio.
- Safe Triangle opcional por ponteiro com tolerância aproximada de 300 ms, preservando clique como padrão, teclado, Escape, foco e categoria ativa.
- Composições de KPI, par de ações, pesquisa exclusiva, labels fixos e checkbox nativo, com documentação do mapeamento Stitch para as classes implementadas.
- Testes de compatibilidade, comportamento, geometria e selects com/sem Tailwind.

### Ajustado nos exemplos
- Alinhamento de cards sem padding de shell duplicado, geometria de controles e hierarquia de ações, reutilizando as classes oficiais.
- Skeleton e conteúdo previsto reservam a mesma geometria mínima; valores monetários extensos permanecem completos, sem redução indiscriminada da fonte.
- Tabelas de referência têm larguras mínimas locais e regiões de rolagem rotuladas. A pesquisa horizontal é uma composição opcional, não uma regra global.
- Exemplos Angular notificam mudanças assíncronas também sem Zone.js.
- Seta SVG dos selects declarada na composição local dos exemplos, com espaço interno de 40 px, preservando foco, teclado, toque e disabled. **A classe global `.eb-select` e seu padding não foram alterados.**

### Compatibilidade e homologação
- Preservadas as 56 classes anteriores, os tokens e a fonte-raiz; CSS anterior permanece prefixo idêntico do CSS 1.2.0 com Sass 1.97.3.
- SCSS mantido idêntico ao homologado na DS-R04. Login preservado integralmente, incluindo modo Git. Nenhum projeto consumidor alterado.
- Distribuição continua somente com SCSS, README e package.json; sem biblioteca Angular compilada, dependências novas ou mecanismo global de Dark Mode.
- 13 testes iniciais aprovados; regressões afetadas repetidas após as correções.
- Exemplos Angular 21.2.25 compilados e executados em navegador. Layouts conferidos em 1440, 1280, 768, 390 e 320 px com Inter e recursos externos dos protótipos.
- Contraste mínimo de 16,26:1 nos oito cenários semânticos iniciais; 20 comparações de skeleton/conteúdo final com diferença de altura de 0 px após DS-R05.1.
- 19 testes de selects em 1280/390/320 px com/sem Tailwind e duas regressões diretamente afetadas aprovados na DS-R05.2.
- Aceite visual humano aprovado após DS-R05.2; publicação v1.2.0 autorizada.

### Limitações
- Toque validado por emulação; dispositivos físicos, leitores de tela e outros motores de navegador não homologados.
- Altura final pode crescer quando quantidade de registros ou texto ainda é desconhecida. Tabelas densas mobile continuam exigindo rolagem interna.
- Protótipos legados usam Tailwind via CDN; esses utilitários não são fornecidos pelo pacote. Fontes Inter e Material Symbols continuam sob responsabilidade da aplicação.

## [1.1.0] — 2026-11-30

### Adicionado
- `styles/enterprise-b2b.scss`: tokens, base e classes `eb-*`, copiados do `src/styles.scss` do `winthor-cash-flow-web` (commit `64a19a1`), implementação de referência da v1.0.0.
- `package.json` para instalar os estilos por versão (`npm install github:CleilsonAndrade/winthor-design-system#v1.1.0`); o pacote instalado contém só `styles/`, `README.md` e `package.json`.

### Validação
- Pacote gerado com `npm pack`, instalado num projeto de teste e compilado com Sass 1.97.3 via `@use 'winthor-design-system/styles/enterprise-b2b'`: CSS idêntico, byte a byte, ao do Fluxo de Caixa.

Nenhuma regra ou protótipo da v1.0.0 mudou.

## [1.0.0] — 2026-11-30

Primeira versão versionada, a partir do pacote exportado do Stitch e dos ajustes homologados no login do Portal de Importação contra o Fluxo de Caixa.

### Regras
- Fonte-raiz obrigatória de 16px (`html`), com texto em 14px (`body`).
- Login: ícone da marca em 18px, 4px abaixo do eyebrow, rótulos `label-lg`, placeholders `Usuário`/`Senha`, botão `Entrar` de 48px sem ícone e com texto em peso 700.
- Erro de acesso no card e na notificação flutuante.
- Notificação flutuante no canto superior direito, deslizando pela direita; erro com ícone `cancel`; 5s para sucesso e 10s para erro e aviso.
- Título da aba no formato `<Página> | <Nome do sistema>`.
- Favicon SVG com as iniciais do sistema em branco sobre `#214F78`.

### Sanitização do pacote do Stitch
- Removidas as telas de aplicações específicas (portal comercial, portal de importação, conferência cadastral, consulta financeira, documentos e anexos, prévia de alerta e e-mail) e a especificação `portal_comercial_stitch.md`.
- Fotos reais de produto embutidas (≈1 MB cada) trocadas por um marcador SVG neutro.
- Códigos, nomes, EAN e descrições de produtos do cadastro trocados por dados de exemplo.
- Links internos corrigidos para os arquivos que permaneceram.
