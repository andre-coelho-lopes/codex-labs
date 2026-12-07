# Como fazer — 01. Prompt com critério de aceite

Este roteiro apoia a execução do [problema e da técnica definidos no LAB.md](LAB.md).

## Preparação

Use a branch `lab/01` e a [preparação comum](docs/aluno.md#preparação-comum). Ela define os terminais, a pasta de evidências e as funções de consulta usadas abaixo. Nos exemplos de troca de branch da preparação, use a branch desta atividade.

## Passo a passo

1. Abra `lab/01`. No navegador, finalize um Kit Clássico sem cupom. Guarde o valor do frete e consulte o pedido por ID.
2. Em uma sessão de leitura, diga `Investigue “corrija o frete” e indique os dados que faltam para aceitar a correção.` Guarde a resposta.
3. Em outra sessão, peça a correção com o critério abaixo. Reinicie `pnpm dev`, repita pelos três produtos e rode `pnpm test`.

```text
Corrija o frete. Até 9999 centavos de subtotal líquido, cobre 1000 de frete. A partir de 10000 líquidos, o frete é zero. Preserve o cálculo com cupom. Prove os três preços de fronteira sem cupom e registre frete, total e ID.
```

**Entregue** as duas respostas, evidência dos três pedidos e a saída dos testes. **Aceite** fretes `1000/0/0` e totais `10999/10000/10001` para Kit Essencial, Clássico e Plus. Ao menos um ID coincide na interface, na API e no SQLite.

Depois desta atividade, veja a [instalação opcional de RTK e Ponytail](docs/aluno.md#entre-os-laboratórios-01-e-02-rtk-e-ponytail), reaproveitada nas próximas branches.
