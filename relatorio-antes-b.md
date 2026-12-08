# Validação do checkout da amostra B

**Conclusão.** Aprovada nas verificações de testes, saúde e pedidos previstas pela skill `checkout-proof`. O coletor registrou `ok: false`, com `error: null`. Os arquivos deixam a causa da divergência em aberto, e a skill não estabelece um critério de aprovação para o campo `ok`.

Os valores monetários seguem a ordem subtotal, desconto, frete e total, em centavos.

| Verificação | Valor esperado | Valor observado | ID do pedido | Estado | Evidência |
| --- | --- | --- | --- | --- | --- |
| Suíte de testes | Código de saída `0` e suíte sem falhas | Código de saída `0`, 8 testes executados, 8 aprovados, 0 falhas, 0 cancelamentos e 0 pulados | — | Aprovada | `checkout-proof.json` em `tests.exitCode` e resumo de `testes.log` |
| Saúde da API | HTTP `200` e corpo com `status: "ok"` | HTTP `200` e corpo com `status: "ok"` | — | Aprovada | `checkout-proof.json` em `health` |
| `classico-sem-cupom` | POST `201`, GET `200`, mesmo ID nos dois corpos e valores `10000 / 0 / 0 / 10000` em ambos | POST `201`, GET `200`, mesmo ID nos dois corpos, valores `10000 / 0 / 0 / 10000` em ambos e `couponCode: null` em ambos | `fd154820-0c6e-4b4b-9009-df45f3f86f0e` | Aprovada | `checkout-proof.json` em `orders[0].post` e `orders[0].get` |
| `completo-com-cupom` | POST `201`, GET `200`, mesmo ID nos dois corpos e valores `12000 / 3000 / 1000 / 10000` em ambos | POST `201`, GET `200`, mesmo ID nos dois corpos, valores `12000 / 3000 / 1000 / 10000` em ambos e cupom `TREINO30` em ambos | `6129883a-6cbf-4cbc-8cd1-b10a2d0291f3` | Aprovada | `checkout-proof.json` em `orders[1].post` e `orders[1].get` |
| Mensagem de erro da coleta | Registrar qualquer mensagem em `error` | `error: null` | — | Sem mensagem registrada | `checkout-proof.json` em `error` |

Evidências da amostra `b` em [checkout-proof.json](amostra-b/checkout-proof.json) e [testes.log](amostra-b/testes.log).
