# 07. A mesma funcionalidade, dois fluxos

**Tempo sugerido:** 60 min, com a instalação concluída antes da atividade.

## Problema

A consulta de pedido ainda não informa a quantidade total de unidades. GET /api/orders/:id deve acrescentar itemCount com a soma das quantidades, inclusive para pedidos anteriores à mudança. Os campos existentes, a criação de pedidos e a resposta 404 para ID inexistente devem ser preservados.

## Técnica a utilizar

Comparação entre implementação por conversa direta e Spec-Driven Development (SDD) com GitHub Spec Kit. No fluxo SDD, use primeiro o Plan Mode do Codex para investigar o problema e discutir a abordagem; depois, use o Spec Kit para registrar a especificação, o plano de execução e as tarefas antes de implementar a funcionalidade.

Os dois fluxos usam o mesmo enunciado, modelo, esforço e critérios de aceite em ambientes e sessões independentes. Mantenha as demais ferramentas equivalentes; o planejamento prévio e os artefatos do Spec Kit fazem parte do método avaliado.

## Resultado esperado

Nos dois fluxos, um pedido anterior com quantidades 2 e 3 retorna itemCount igual a 5, preserva os demais campos e mantém o controle de ID inexistente com HTTP 404. A criação de pedidos conserva o contrato anterior, sem itemCount.

A entrega do fluxo SDD inclui o plano discutido no Plan Mode, a especificação, o plano de execução e as tarefas gerados pelo Spec Kit, revisados antes da implementação. Compare tempo até o primeiro aceite, retrabalho, cobertura e rastreabilidade, sem pressupor um vencedor.

O [LAB.HOWTO.md](LAB.HOWTO.md) reúne o passo a passo e os comandos de apoio.
