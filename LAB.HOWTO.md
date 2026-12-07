# Como fazer — 06. Loop com regra de parada

Este roteiro apoia a execução do [problema e da técnica definidos no LAB.md](LAB.md).

## Preparação

Use a branch `lab/06` e a [preparação comum](docs/aluno.md#preparação-comum). Ela define os terminais, a pasta de evidências e as funções de consulta usadas abaixo. Nos exemplos de troca de branch da preparação, use a branch desta atividade.

## Passo a passo

1. Em `lab/06`, tente finalizar um Kit Clássico no navegador uma vez. Guarde a mensagem. No terminal 2, rode as duas sondagens.

```bash
(
  set -o pipefail
  (
    for lab_attempt in 1 2; do
      if lab_status=$(curl -sS --max-time 3 -o "$LAB_EVIDENCE/health-$lab_attempt.json" \
        -w '%{http_code}' "$LAB_URL/api/health"); then
        printf 'Tentativa %s HTTP %s\n' "$lab_attempt" "$lab_status"
        if [ "$lab_status" = 200 ]; then
          exit 0
        fi
      else
        lab_curl_rc=$?
        printf 'Tentativa %s sem resposta HTTP completa (curl %s)\n' "$lab_attempt" "$lab_curl_rc"
      fi
    done
    exit 1
  ) 2>&1 | tee "$LAB_EVIDENCE/tentativas.txt"
)
```

2. Em leitura, mostre o erro e os resultados. Peça que o agente registre objetivo, ação, verificação e próximo ajuste. Ao observar os dois `503` e saída `1`, termine a rodada como bloqueada. Em falha de conexão, confira a URL e o processo.
3. Autorize uma segunda rodada de correção naquela branch. Reinicie. Registre `lab_get /api/health` com 200 e finalize um Kit Clássico no navegador. Correlacione o ID com a API e o SQLite.

**Entregue** as duas rodadas e suas evidências. **Aceite** parada explícita na primeira, health 200 e pedido de `10000` persistido na segunda.
