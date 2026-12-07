# 08. Manager e duas entregas em paralelo

**Tempo sugerido:** 35 min.

## Problema

O checkout precisa de duas funcionalidades integradas. A Web deve oferecer busca por nome sem distinguir maiúsculas e minúsculas, estado sem resultados e restauração do catálogo ao limpar, preservando o carrinho. A API deve oferecer GET /api/orders com até cinco pedidos, do mais novo ao mais antigo, no envelope {"orders":[...]}; um banco vazio retorna {"orders":[]}. A criação de pedidos e a consulta por ID continuam funcionando.

## Técnica a utilizar

Desenvolvimento paralelo coordenado por um manager, com responsáveis e fronteiras de arquivos definidos, integração das entregas e revisão independente. As duas funcionalidades precisam ser aceitas como parte de um mesmo fluxo de compra.

## Resultado esperado

Um produto encontrado pela busca é comprado no navegador, e o mesmo ID aparece no histórico da API. Busca, carrinho preservado, histórico vazio, limite de cinco e ordenação têm evidências. A entrega reúne responsáveis, diffs, verificações individuais, fluxo integrado e parecer de revisão.

O [LAB.HOWTO.md](LAB.HOWTO.md) reúne o passo a passo e os comandos de apoio.
