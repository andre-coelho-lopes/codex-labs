# Como fazer — 07. A mesma funcionalidade, dois fluxos

Este roteiro apoia a execução do [problema e da técnica definidos no LAB.md](LAB.md).

## Preparação

Use a branch `lab/07` e a [preparação comum](docs/aluno.md#preparação-comum). Ela define os terminais, a pasta de evidências e as funções de consulta usadas abaixo. Nos exemplos de troca de branch da preparação, use a branch desta atividade.

## Passo a passo

Em uma pasta que possa conter dois clones, prepare `lab/07` duas vezes. Use `pnpm run setup` e `pnpm dev` em cada pasta. Registre as URLs separadamente.

```bash
git clone --branch lab/07 https://github.com/comdado/codex-labs.git codex-labs-07-direto
git clone --branch lab/07 https://github.com/comdado/codex-labs.git codex-labs-07-sdd
```

1. Nos dois clones, cole o bloco no respectivo terminal 2 antes de editar. Use as funções da preparação comum e uma pasta de evidências por clone. Guarde os IDs de cada clone, o corpo anterior e o 404.

```bash
lab_order '{"items":[{"productId":"kit-classico","quantity":2},{"productId":"kit-plus","quantity":3}]}' \
  | tee "$LAB_EVIDENCE/criacao-antes.txt"
printf 'ID retornado neste clone: '
IFS= read -r LAB_ORDER_ID
lab_get "/api/orders/$LAB_ORDER_ID" | tee "$LAB_EVIDENCE/get-antes.txt"
lab_get /api/orders/pedido-inexistente | tee "$LAB_EVIDENCE/inexistente-antes.txt"
```

2. Use sessões novas com o mesmo modelo, esforço, recursos e critério de aceite. Inicie a medição quando enviar o mesmo enunciado em cada clone.

   > Adicione `itemCount` ao JSON de `GET /api/orders/:id` com a soma de quantidades do pedido, inclusive para pedidos criados antes da alteração. Preserve os campos existentes e a resposta 404 para ID inexistente.

3. **Conversa direta.** Dê o enunciado e a prova anterior e passe à implementação na conversa. **SDD.** Use o mesmo enunciado e a mesma prova. Peça `spec.md` com contrato e aceite, `plan.md` com a estratégia e `tasks.md` com a ordem das tarefas. Confira cada documento e só então autorize implementar e testar. Para quem já usa Spec Kit, a sequência de referência é `$speckit-specify`, `$speckit-plan`, `$speckit-tasks` e `$speckit-implement`. Faça a comparação nas duas cópias de `lab/07`. [Spec Kit para Codex](https://github.github.io/spec-kit/integrations/codex.html)
4. Reinicie o servidor de cada clone e rode `lab_url`. Repita os GETs abaixo. Confira `itemCount: 5` no pedido que já existia e compare seus demais campos com o GET anterior. Rode os testes pertinentes depois da prova HTTP.

```bash
lab_get "/api/orders/$LAB_ORDER_ID" | tee "$LAB_EVIDENCE/get-depois.txt"
lab_get /api/orders/pedido-inexistente | tee "$LAB_EVIDENCE/inexistente-depois.txt"
```

5. Para cada fluxo, anote tempo até o primeiro aceite, retrabalho, cenários cobertos e evidências que ligam pedido e verificação. Se forem turmas diferentes, use as mesmas condições quando possível e registre as diferenças.

**Entregue** as provas HTTP, a comparação e os três documentos da cópia SDD. **Aceite** os mesmos resultados verificáveis nos dois fluxos. Descreva as diferenças observadas sem pressupor qual fluxo será melhor.
