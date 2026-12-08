## Relatório de análise da especificação

A prova principal está bem definida. T002 e T008 exigem consultar **o mesmo ID no mesmo SQLite** antes e depois da alteração. O GET deve continuar retornando HTTP 200 e o JSON anterior completo, acrescido apenas de `itemCount: 5`. A fixture automatizada de 2 + 3 e o pedido novo com uma única linha de quantidade 4 distinguem a soma de unidades da contagem de linhas. O 404 também tem comparação integral de status e corpo. A principal lacuna de aceite está na prova do contrato de criação. [T002](specs/001-add-order-item-count/tasks.md:17) · [T003–T004](specs/001-add-order-item-count/tasks.md:27) · [T008](specs/001-add-order-item-count/tasks.md:35) · [T011](specs/001-add-order-item-count/tasks.md:50)

| ID | Categoria | Gravidade | Achado | Ajuste sugerido |
|---|---|---|---|---|
| C1 | Subespecificação | Alta | T010 e T012 pedem o corpo do POST conforme o contrato, mas o contrato lista os campos de `Order` sem definir como comparar valores e tipos da criação. A igualdade GET/POST de T013 pode passar mesmo se ambos devolverem o mesmo valor incorreto. [Contrato](specs/001-add-order-item-count/contracts/orders.md:14) · [T010](specs/001-add-order-item-count/tasks.md:46) · [T012–T013](specs/001-add-order-item-count/tasks.md:51) | Em T010, exigir igualdade profunda com um resultado esperado independente para uma entrada conhecida, incluindo campos internos e ausência de extras. Validar `id` e `createdAt` separadamente por serem gerados a cada criação. |
| F1 | Inconsistência | Média | O plano numera a alteração da API antes da escrita dos testes. T004 exige demonstrar que as novas asserções falham antes de T007. T009 e T010 também devem passar antes e depois de T007, mas aparecem na fase posterior. [Plano](specs/001-add-order-item-count/plan.md:39) · [T004](specs/001-add-order-item-count/tasks.md:28) · [Dependências](specs/001-add-order-item-count/tasks.md:58) | Alinhar plano e tarefas na mesma ordem. Capturar a linha de base, executar os testes novos do GET e as regressões do POST e do 404, aplicar T007 e repetir as verificações. |
| E1 | Cobertura de campos | Alta | T003 cita explicitamente os oito campos de `Order` e três campos adicionais de item, mas essas citações só orientam a montagem da fixture. A única tarefa de implementação, T007, cita `Resposta da consulta.itemCount` e `Item persistido.quantity`. [Modelo](specs/001-add-order-item-count/data-model.md:3) · [T003](specs/001-add-order-item-count/tasks.md:27) · [T007](specs/001-add-order-item-count/tasks.md:34) | Vincular os campos restantes às definições canônicas em T007 como condições de preservação da resposta. Manter o escopo da implementação restrito ao GET 200. |

### Cobertura dos requisitos

| Requisito ou critério | Tem tarefa? | Tarefas principais | Cobertura |
|---|---|---|---|
| RF-001 | Sim | T003–T008, T013 | Soma das quantidades e `itemCount` na raiz do GET 200. |
| RF-002 | Sim | T002–T005, T007–T008, T013 | Mesmo pedido persistido, fixture direta no SQLite e pedidos novos. |
| RF-003 | Sim | T003–T006, T008, T013 | Igualdade profunda, incluindo os itens. |
| RF-004 | Sim | T002, T007, T009, T011 | Status e corpo exatos do 404 antes e depois. |
| RF-005 | Sim | T004–T007, T010, T012 | POST sem `itemCount` e regressões de cupom inválido e carrinho vazio. O corpo de sucesso precisa da comparação descrita em C1. |
| CS-001 | Sim | T003–T004, T008, T013 | Totais 5 e 4 com preservação dos campos existentes. |
| CS-002 | Sim | T009–T012 | 404 e contratos de criação válida e rejeitada, com a lacuna de C1. |
| CS-003 | Sim | T002–T005, T008–T014 | Regressões automatizadas, prova HTTP local e verificações do projeto. |

### Cobertura dos campos do modelo

| Campos canônicos | Origem | Tarefa de implementação | Situação |
|---|---|---|---|
| `Order.id`, `Order.createdAt`, `Order.subtotalCents`, `Order.discountCents`, `Order.shippingCents`, `Order.totalCents`, `Order.couponCode`, `Order.items` | [Modelo](specs/001-add-order-item-count/data-model.md:5) | — | Citados apenas em T003. |
| `Item persistido.productId`, `Item persistido.name`, `Item persistido.unitPriceCents` | [Modelo](specs/001-add-order-item-count/data-model.md:6) | — | Citados apenas em T003. |
| `Item persistido.quantity`, `Resposta da consulta.itemCount` | [Modelo](specs/001-add-order-item-count/data-model.md:6) | T007 | Citações resolvidas e coerentes com as restrições canônicas. |

**Métricas.** 5 requisitos funcionais, 3 critérios verificáveis e 14 tarefas. Cobertura documental de 8/8 por pelo menos uma tarefa. Zero ambiguidades, duplicações, conflitos com a constituição ou achados críticos. Todas as tarefas estão vinculadas a requisitos, cenários ou etapas do plano.

### Próximas ações

Antes de `$speckit-implement`, recomendo usar `$speckit-plan` para alinhar a ordem da prova e `$speckit-tasks` para explicitar a comparação integral do POST 201 e as referências aos campos preservados. A revisão foi documental e somente de leitura. A execução HTTP e as verificações automatizadas ficam para a implementação.

Quer que eu proponha a redação exata dos ajustes no plano e nas tarefas para sua avaliação?