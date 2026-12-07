# 07. A mesma funcionalidade, dois fluxos

**30 min.** Use dois clones normais e independentes de `lab/07` e sessões novas com o mesmo modelo, esforço e recursos. Em ambas, crie antes da edição um pedido com duas unidades de Kit Clássico e três de Kit Plus. Guarde o ID e o corpo do GET desse pedido.

Use este enunciado nos dois fluxos.

> Adicione `itemCount` ao JSON de `GET /api/orders/:id` com a soma de quantidades do pedido, inclusive para pedidos criados antes da alteração. Preserve os campos existentes e a resposta 404 para ID inexistente.

Em um clone, implemente a partir da conversa direta. No outro, passe por `spec.md`, `plan.md` e `tasks.md` antes de implementar. Em ambos, reinicie e prove pelo HTTP que o pedido já registrado tem `itemCount: 5`, o restante do corpo coincide e o controle inexistente mantém 404. Registre tempo até o primeiro aceite, retrabalho, cenários cobertos e rastreabilidade.
