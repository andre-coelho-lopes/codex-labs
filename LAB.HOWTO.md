# Como fazer — 09. Skill de validação

Este roteiro apoia a execução do [problema e da técnica definidos no LAB.md](LAB.md).

## Preparação

Use a branch `lab/09` e a [preparação comum](docs/aluno.md#preparação-comum). Ela define os terminais, a pasta de evidências e as funções de consulta usadas abaixo. Nos exemplos de troca de branch da preparação, use a branch desta atividade.

## Passo a passo

1. Em `lab/09`, faça `pnpm test` e um Kit Clássico sem cupom no navegador. Anote o que teria de explicar para repetir a prova.
2. A skill já está em `.agents/skills/checkout-proof`. Use o coletor no terminal 2. Comece com uma pasta de saída nova dentro das evidências.

```bash
node .agents/skills/checkout-proof/collect.mjs "$LAB_URL" "$LAB_EVIDENCE/prova-1"
```

3. Abra o Codex em leitura nessa branch. Use `/skills` ou `$checkout-proof`. Peça para conferir `checkout-proof.json` e `testes.log` de `prova-1`. Cole o caminho absoluto se necessário.
4. Faça uma melhoria pequena no `SKILL.md` da branch. Rode o mesmo coletor para `prova-2` e abra nova sessão com a skill revisada. Compare os relatórios e o efeito da melhoria.

**Entregue** as duas tabelas, as evidências e a melhoria. **Aceite** health e testes aprovados e, em cada coleta, dois POSTs 201 e GETs 200 dos mesmos IDs, com os valores esperados. Os quatro pedidos das duas coletas têm IDs distintos. [Criação e descoberta de skills](https://learn.chatgpt.com/docs/build-skills)
