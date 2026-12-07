# 07. A mesma funcionalidade, dois fluxos

**Tempo sugerido:** 30 min.

## Problema

A consulta de pedido ainda não informa a quantidade total de unidades. GET /api/orders/:id deve acrescentar itemCount com a soma das quantidades, inclusive para pedidos anteriores à mudança. Os campos existentes, a criação de pedidos e a resposta 404 para ID inexistente devem ser preservados.

## Técnica a utilizar

Comparação entre implementação por conversa direta e Spec-Driven Development (SDD), com especificação, plano e tarefas. Os dois fluxos usam o mesmo enunciado, modelo, esforço, recursos e critérios de aceite em ambientes e sessões independentes.

## Resultado esperado

Nos dois fluxos, um pedido anterior com quantidades 2 e 3 retorna itemCount igual a 5, preserva os demais campos e mantém o controle de ID inexistente com HTTP 404. A entrega compara tempo até o primeiro aceite, retrabalho, cobertura e rastreabilidade, incluindo os documentos de especificação, plano e tarefas do fluxo SDD, sem pressupor um vencedor.

O [LAB.HOWTO.md](LAB.HOWTO.md) reúne o passo a passo e os comandos de apoio.
