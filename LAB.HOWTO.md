# Como fazer — 05. Validação de quantidade e hook

Este roteiro apoia a execução do [problema e da técnica definidos no LAB.md](LAB.md).

## Preparação

Use a branch `lab/05` e a [preparação comum](docs/aluno.md#preparação-comum). Ela define os terminais, a pasta de evidências e as funções de consulta usadas abaixo. Nos exemplos de troca de branch da preparação, use a branch desta atividade.

## Passo a passo

1. Em `lab/05`, faça dois pedidos do Kit Clássico. O preço par em centavos permite observar o pedido fracionário.

```bash
for quantity in 0 0.5; do
  lab_order "{\"items\":[{\"productId\":\"kit-classico\",\"quantity\":$quantity}]}" \
    | tee "$LAB_EVIDENCE/quantidade-antes-$quantity.txt"
done
node -p 'JSON.stringify({cwd:process.cwd(),stop_hook_active:false})' \
  | node scripts/check-quantity.mjs | tee "$LAB_EVIDENCE/hook-antes.json"
```

2. Na raiz, abra o Codex em escrita. Em `/hooks`, leia o evento `Stop` de `.codex/hooks.json` e revise `scripts/check-quantity.mjs`. Aprovar o hook permite executar o comando configurado fora do sandbox do agente. Aprove apenas o hook didático revisado.
3. Cole os dois HTTP iniciais e peça a correção da validação para inteiros de 1 a 99. Mantenha `QUANTITY_INVALID` e o envelope HTTP. Observe o `Stop` ao fim do turno.
4. Reinicie `pnpm dev` no terminal 1 e atualize a URL no terminal 2. Use `lab_db` antes e depois de repetir os dois pedidos, faça um pedido com quantidade `2` e rode `node --test tests/quantity.test.ts`. Repita a chamada do hook via stdin para verificar a saída verde. Desative o hook em `/hooks` ao terminar.

**Entregue** HTTP antes e depois, contagem antes e depois dos inválidos, controle válido, teste focado e saídas do hook. **Aceite** `400 QUANTITY_INVALID` sem novas linhas para `0` e `0.5`, `201` no válido e teste aprovado. [Hooks do Codex](https://learn.chatgpt.com/docs/hooks)
