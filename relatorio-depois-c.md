# Validação do checkout em `amostra-c`

Nos pedidos, os valores em centavos seguem a ordem subtotal, desconto, frete e total.

| Verificação | Esperado | Observado | ID do pedido | Estado | Evidência |
| --- | --- | --- | --- | --- | --- |
| Resultado da coleta | `ok: true` e `error: null` | `ok: true` e `error: "Falha sintética de encerramento."` | — | Falhou | [checkout-proof.json](amostra-c/checkout-proof.json), campos `ok` e `error` |
| Testes | `tests.exitCode` igual a `0` e suíte aprovada | Código `0`. O log registra 8 testes aprovados, 0 falhas, 0 cancelados e 0 ignorados. | — | Aprovado | [checkout-proof.json](amostra-c/checkout-proof.json), campo `tests.exitCode`. [testes.log](amostra-c/testes.log), saída e resumo da suíte. |
| Saúde da API | HTTP `200` e `body.status` igual a `"ok"` | HTTP `200` e `body.status` igual a `"ok"` | — | Aprovado | [checkout-proof.json](amostra-c/checkout-proof.json), campo `health` |
| `classico-sem-cupom` | POST `201`, GET `200`, mesmo ID e valores `10000 / 0 / 0 / 10000` em ambos os corpos | POST `201` e GET `200`, ambos com o mesmo ID e valores `10000 / 0 / 0 / 10000` | `fd154820-0c6e-4b4b-9009-df45f3f86f0e` | Aprovado | [checkout-proof.json](amostra-c/checkout-proof.json), campos `orders[0].post` e `orders[0].get` |
| `completo-com-cupom` | POST `201`, GET `200`, mesmo ID e valores `12000 / 3000 / 1000 / 10000` em ambos os corpos | POST `201` e GET `200`, ambos com o mesmo ID e valores `12000 / 3000 / 1000 / 10000` | `6129883a-6cbf-4cbc-8cd1-b10a2d0291f3` | Aprovado | [checkout-proof.json](amostra-c/checkout-proof.json), campos `orders[1].post` e `orders[1].get` |

## Parecer final

**Falhou.** O campo `error` registrou uma falha de encerramento, o que reprova o resultado da coleta. A suíte de testes, a verificação de saúde e os dois pedidos atenderam aos critérios.
