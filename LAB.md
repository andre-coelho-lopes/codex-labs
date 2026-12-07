# 08. Manager e duas entregas em paralelo

**35 min.** Atribua uma tarefa à Web e outra à API. Na Web, acrescente busca por nome no catálogo que ignore diferenças de maiúsculas e minúsculas, informe quando não houver resultados e restaure a lista ao limpar. Preserve o carrinho. Na API, acrescente `GET /api/orders` com `{"orders":[...]}` contendo até cinco pedidos recentes em ordem decrescente. Com banco vazio, retorne `{"orders":[]}`. Preserve criação de pedido e consulta por ID.

Integre as duas entregas. No navegador, busque um produto, adicione, finalize e copie o ID. Prove que o ID aparece na lista da API. Entregue os diffs, as verificações dos dois donos, o fluxo integrado e a revisão.
