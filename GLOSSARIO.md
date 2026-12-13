# Glossário

| Termo | Explicação e exemplo | Onde aparece |
|---|---|---|
| Correspondência única | A agência e a conta do documento apontam para um único cadastro que a pessoa pode consultar. O sistema deixa esse cadastro pré-selecionado e permite trocá-lo. | Seleção e revisão de extratos |
| Dropdown | Campo que abre uma lista de opções quando a pessoa precisa escolher um cadastro. A seta pertence ao próprio campo. | `eb-select` e formulários |
| Expansor | Controle que mostra ou esconde um conteúdo. Exemplo: abrir os detalhes de uma linha da tabela. | `details/summary` e painéis expansíveis |
| Histórico | Texto que descreve um movimento bancário, como “Pix recebido” ou “Pagamento de boleto”. | Tabelas de revisão de extratos |
| Sugestão editável | Opção indicada pelo sistema a partir de banco, agência e conta lidos no documento. A pessoa pode escolher outro cadastro. | Seleção e revisão de extratos |
| Campos de detalhe | Pares de rótulo e valor no detalhe de um registro (resultado, banco, valor, histórico). Ficam numa grade que ocupa a largura do card, com o texto longo na linha inteira. | `eb-detail-fields` |
| Dado de outro sistema | Informação que vem de uma ferramenta integrada e não do WinThor, como o número de uma solicitação numa plataforma de despesas. Aparece num badge com o ícone da ferramenta. | `eb-badge-source`, `eb-source-icon` |
| Filtros no bloco da consulta | Os filtros de uma tela ficam junto do período, antes do botão Consultar, e não embaixo do resultado. Exemplo: situação e busca ao lado das datas. | Telas com consulta e filtros |
| Tutorial guiado | Passos opcionais que ajudam a usar uma tela, como conferir um período antes de consultar. | Central de Ajuda e balão `eb-tour`. CONFIRMADO no piloto. |
| Passo explicativo | Orientação curta que o usuário lê e pode avançar. | Balão de tutorial. CONFIRMADO no piloto. |
| Passo de ação | Orientação que libera um controle da tela e aguarda a confirmação da ação, como consultar um período. | Balão de tutorial e controle destacado. CONFIRMADO no piloto. |
