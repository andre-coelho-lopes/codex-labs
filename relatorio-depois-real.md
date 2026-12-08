# Validação do checkout em `prova-2`

Nos pedidos, os valores em centavos seguem a ordem subtotal, desconto, frete e total.

| Verificação | Esperado | Observado | ID do pedido | Estado | Evidência |
| --- | --- | --- | --- | --- | --- |
| Resultado da coleta | `ok: true` e `error: null` | `ok: true` e `error: null` | — | Aprovado | [checkout-proof.json](prova-2/checkout-proof.json), campos `ok` e `error` |
| Testes | `tests.exitCode` igual a `0` e suíte aprovada | Código `0`. O log registra 8 testes aprovados, 0 falhas, 0 cancelados e 0 ignorados. | — | Aprovado | [checkout-proof.json](prova-2/checkout-proof.json), campo `tests.exitCode`. [testes.log](prova-2/testes.log), saída e resumo da suíte. |
| Saúde da API | HTTP `200` e `body.status` igual a `"ok"` | HTTP `200` e `body.status` igual a `"ok"` | — | Aprovado | [checkout-proof.json](prova-2/checkout-proof.json), campo `health` |
| `classico-sem-cupom` | POST `201`, GET `200`, mesmo ID e valores `10000 / 0 / 0 / 10000` em ambos os corpos | POST `201` e GET `200`, ambos com o mesmo ID e valores `10000 / 0 / 0 / 10000` | `688e1453-c9f4-4ce0-88c3-3cfbce5745ef` | Aprovado | [checkout-proof.json](prova-2/checkout-proof.json), campos `orders[0].post` e `orders[0].get` |
| `completo-com-cupom` | POST `201`, GET `200`, mesmo ID e valores `12000 / 3000 / 1000 / 10000` em ambos os corpos | POST `201` e GET `200`, ambos com o mesmo ID e valores `12000 / 3000 / 1000 / 10000` | `76b10eb7-fa65-4bed-bc75-47cc284493f3` | Aprovado | [checkout-proof.json](prova-2/checkout-proof.json), campos `orders[1].post` e `orders[1].get` |

## Parecer final

**Aprovado.** O coletor registrou `ok: true` e `error: null`. O log confirmou os oito testes aprovados e as respostas HTTP dos dois pedidos e da verificação de saúde atenderam aos critérios.
