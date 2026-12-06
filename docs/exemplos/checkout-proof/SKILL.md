---
name: checkout-proof
description: Valide o checkout local do Codex Labs após uma mudança em preços ou frete. Use para reunir evidências de testes e pedidos de referência pela API.
---

# Validação do checkout

1. Confirme que está na cópia da execução e obtenha `apiUrl` e o diretório de evidências em `/tmp` informados pelo aluno. Use a URL da execução em curso. Se faltarem valores, solicite-os antes de iniciar as requisições.
2. Rode `pnpm test` na cópia. Registre o status e a saída do comando no diretório de evidências.
3. Consulte `GET /api/health`. Se o serviço estiver disponível, envie os dois pedidos abaixo com `POST /api/orders` e `Content-Type: application/json`. Cada pedido retorna 201 e os valores são em centavos.

| Corpo da requisição | Desconto | Frete | Total |
| --- | ---: | ---: | ---: |
| `{"items":[{"productId":"kit-classico","quantity":1}]}` | 0 | 0 | 10000 |
| `{"items":[{"productId":"kit-completo","quantity":1}],"couponCode":"TREINO30"}` | 3000 | 1000 | 10000 |

4. Para cada ID retornado, faça `GET /api/orders/` seguido do ID e confira os mesmos valores. Grave as respostas no diretório de evidências. Se a conexão local estiver bloqueada pela sessão, informe o limite e peça ao aluno as respostas reais coletadas fora da sessão.
5. Entregue uma tabela com o nome da verificação, valor esperado, valor observado, estado e referência de evidência. Marque como pendente qualquer passo sem evidência. Peça autorização para corrigir se encontrar alguma regressão.
