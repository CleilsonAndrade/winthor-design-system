# Questões em aberto

| Número | Pergunta | Tipo | Quem responde | Desde quando |
|---|---|---|---|---|
| [Q-001](#q-001) | Os protótipos e os estados visuais foram conferidos em navegador após a mudança global dos expansores? | Pendência de verificação | Design e desenvolvimento Web | 2026-12-09 |
| [Q-002](#q-002) | O balão do tutorial mantém o visual ao usar as classes oficiais? | Pendência de verificação | Design e desenvolvimento Web | 2026-12-13 |

## Q-001 — Conferência visual da versão 2.0.0

**Pergunta:** Os protótipos e os estados visuais foram conferidos em navegador após a mudança global dos expansores?

**Tipo:** Pendência de verificação.

**Por que importa:** A regra esconde o marcador triangular nativo em toda aplicação que carrega o SCSS. Um expansor sem controle próprio pode deixar de indicar visualmente que há conteúdo para abrir.

**O que já sabemos:** O SCSS compila com Sass 1.97.3 e a regra está descrita neste repositório. [Confiança: visto no código, sem conferência visual nesta versão.]

**O que falta para fechar:** Rodar os testes de navegador e conferir teclado, foco, seta do dropdown, botão de exclusão e expansores nos tamanhos de tela cobertos pelo projeto.

**Onde afeta:** [Especificação de seleção e revisão de extratos](enterprise_b2b_design_system.md#seleção-de-cadastro-e-revisão-de-extratos) e [CHANGELOG 2.0.0](CHANGELOG.md#200--2026-12-09).

**Situação:** Aberta.

## Q-002

- **Pergunta.** O balão do tutorial mantém o visual ao usar as classes oficiais?
- **Tipo.** Pendência de verificação.
- **Por que importa.** As aplicações precisam compartilhar o mesmo padrão visual.
- **O que já sabemos.** A equipe aprovou o visual no piloto. As classes genéricas e o protótipo estão implementados na branch do Design System. A compilação Sass e a simulação de abertura, avanço, retorno, Escape e foco passaram em 13/12/2026.
- **O que falta.** A integração local na versão candidata 2.2.0-rc.1 compilou e passou nos testes do piloto. Conferir o protótipo e comparar o balão integrado em janela estreita e com teclado. Repetir a prova de avanço, saída e recuperação do foco após adotar as classes.
- **Onde afeta.** [Tutorial guiado](enterprise_b2b_design_system.md#tutorial-guiado).
- **Situação.** Aberta.

## Fechadas e descartadas

Nenhuma questão fechada ou descartada até 2026-12-09.
