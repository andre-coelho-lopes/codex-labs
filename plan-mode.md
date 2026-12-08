Vou verificar a rota, os consumidores e os testes na branch atual para definir o plano e as evidências de aceitação.

# Adicionar `itemCount` à consulta de pedidos

## Contrato e implementação

- Em [server.ts](apps/api/src/server.ts), acrescentar `itemCount` somente à resposta `200` de `GET /api/orders/:id`. Somar `order.items[].quantity` a partir de zero e retornar o resultado como número JSON. Preservar todos os campos e valores que a consulta já retorna.
- Calcular o total a cada consulta. O SQLite já guarda as quantidades em `items_json`, e `store.find` já devolve os itens do pedido. A mudança dispensa migração, preenchimento retroativo e alterações no tipo compartilhado `Order`.
- Preservar o `POST /api/orders` com seu contrato atual, incluindo o `201` e a ausência de `itemCount`. Para um ID válido e inexistente, preservar o `404` com `{"error":{"code":"ORDER_NOT_FOUND","message":"Pedido não encontrado."}}`.

## Consumidores e testes

- Atualizar as comparações de igualdade entre GET e POST nos testes da API, no teste de reinício do servidor e no coletor de evidências de exemplo. Comparar o GET completo com o pedido criado acrescido do `itemCount` esperado e verificar explicitamente a ausência do campo no POST. O checkout web usa o POST para criar pedidos e segue com o mesmo contrato.
- Em [tests/api.test.ts](tests/api.test.ts), inserir um pedido fictício com quantidades `2` e `3` diretamente no SQLite temporário pelo formato atual, antes do GET e sem passar pelo POST. Verificar `200` e igualdade completa com os dados da fixture acrescidos de `itemCount: 5`. Cobrir também o `404` com igualdade exata do corpo.
- Manter as verificações de concorrência, persistência, valores monetários e eventos. No teste de reinício, confirmar que o pedido criado com quantidade `1` retorna `itemCount: 1` após reabrir o mesmo banco.

## Evidências esperadas

- Na etapa de execução, usar Node.js 24 e pnpm 11, preparar com `pnpm run setup` e usar a URL local exibida por `pnpm dev`. Antes da edição, registrar o POST fictício com quantidades `2` e `3`, seu GET `200` e o GET `404`. Após a edição, consultar o mesmo ID no mesmo SQLite e confirmar que `itemCount: 5` é a única diferença no JSON. Comparar também o status e o corpo do `404` antes e depois.
- Registrar um novo POST `201` sem `itemCount` e o GET `200` desse pedido com `itemCount: 1`. Guardar status e corpos em `/tmp`. Executar `pnpm test`, `pnpm typecheck` e `pnpm build`.

## Ambiguidades e estado atual

- A soma representa unidades. Um pedido anterior é uma linha já gravada no SQLite antes da edição. O teste com fixture cobre o formato persistido, e a prova HTTP com o mesmo ID cobre a continuidade dos dados entre as versões. O contrato e o roteiro do laboratório resolvem essas decisões.
- A inspeção foi somente leitura na branch `lab/07`. Nenhum arquivo foi alterado, e os testes e as provas HTTP ficam para a execução. O ambiente usou Node.js `24.16.0`, mas o comando `pnpm` retornou `12.26.0` após falhar ao ativar a versão fixada em modo somente leitura. Confirmar o uso do pnpm `11.25.0` antes da validação.

