# Guia do aluno

Cada atividade tem uma branch e um `LAB.md` na raiz. Os dez laboratórios e a demonstração somam 5 h 10 min. Siga o [início rápido](../README.md) e o [checklist](checklist.md).

| Atividade | Branch | Tempo |
| --- | --- | ---: |
| [01. Prompt com critério de aceite](#01-prompt-com-critério-de-aceite) | [lab/01](https://github.com/comdado/codex-labs/blob/lab/01/LAB.md) | 25 min |
| [02. Instruções por diretório](#02-instruções-por-diretório) | [lab/02](https://github.com/comdado/codex-labs/blob/lab/02/LAB.md) | 25 min |
| [03. Demonstração de contexto](#03-demonstração-de-contexto) | [lab/03](https://github.com/comdado/codex-labs/blob/lab/03/LAB.md) | 15 min |
| [04. MCP e sandbox](#04-mcp-e-sandbox) | [lab/04](https://github.com/comdado/codex-labs/blob/lab/04/LAB.md) | 25 min |
| [05. Validação de quantidade e hook](#05-validação-de-quantidade-e-hook) | [lab/05](https://github.com/comdado/codex-labs/blob/lab/05/LAB.md) | 30 min |
| [06. Loop com regra de parada](#06-loop-com-regra-de-parada) | [lab/06](https://github.com/comdado/codex-labs/blob/lab/06/LAB.md) | 30 min |
| [07. A mesma funcionalidade, dois fluxos](#07-a-mesma-funcionalidade-dois-fluxos) | [lab/07](https://github.com/comdado/codex-labs/blob/lab/07/LAB.md) | 30 min |
| [08. Manager e duas entregas em paralelo](#08-manager-e-duas-entregas-em-paralelo) | [lab/08](https://github.com/comdado/codex-labs/blob/lab/08/LAB.md) | 35 min |
| [09. Skill de validação](#09-skill-de-validação) | [lab/09](https://github.com/comdado/codex-labs/blob/lab/09/LAB.md) | 30 min |
| [10. Goal com pausa e retomada](#10-goal-com-pausa-e-retomada) | [lab/10](https://github.com/comdado/codex-labs/blob/lab/10/LAB.md) | 45 min |
| [11. Revisão de diff com evidência](#11-revisão-de-diff-com-evidência) | [lab/11](https://github.com/comdado/codex-labs/blob/lab/11/LAB.md) | 20 min |

## Preparação comum

Nas atividades com servidor, use o **terminal 1** para `pnpm dev`, o **terminal 2** para HTTP e testes e o **terminal 3** para o Codex. Comece na raiz da mesma pasta clonada. Para passar ao próximo exercício, encerre o servidor com `Ctrl+C`, confira `git status --short` e preserve o que fez em um commit local antes de trocar. Se preferir manter as alterações em aberto, abra outro clone. Mantenha cada serviço ativo apenas enquanto estiver usando sua pasta.

```bash
git switch lab/01
git branch --show-current
LAB_EVIDENCE=$(mktemp -d /tmp/codex-labs-XXXXXX)
printf '%s\n' "$LAB_EVIDENCE"
pnpm dev 2>&1 | tee "$LAB_EVIDENCE/servico.log"
```

Nos próximos exercícios, use a branch da tabela. Leia `LAB.md` antes de enviar o prompt. O servidor mostra uma linha `Checkout:` com a URL. Use o mesmo endereço no navegador e nos comandos da API. Se precisar reiniciar após editar a API, pare com `Ctrl+C` e rode `pnpm dev` na mesma pasta e branch. Volte a usar o endereço da linha mais recente. Os pedidos permanecem no arquivo `.data/checkout.sqlite` daquele clone, inclusive quando se troca de branch na mesma pasta.

Para executar atividades ou entregas em paralelo, use clones Git em pastas distintas. Cada clone tem seu SQLite e o servidor anuncia uma porta disponível. Exemplo para abrir uma segunda cópia do Lab 08, a partir da pasta que contém o primeiro clone.

```bash
git clone --branch lab/08 https://github.com/comdado/codex-labs.git codex-labs-08-extra
cd codex-labs-08-extra
pnpm run setup
```

No terminal 2, cole o bloco e informe o diretório de evidências do terminal 1 e a URL exibida depois de `Checkout:`. Depois de reiniciar o servidor, rode `lab_url` e informe a URL atual.

```bash
printf 'Diretório de evidências: '
IFS= read -r LAB_EVIDENCE
export LAB_EVIDENCE

lab_url() {
  printf 'URL do checkout: '
  IFS= read -r LAB_URL && [ -n "$LAB_URL" ] && export LAB_URL
}
lab_get() {
  curl -sS --max-time 5 -w '\nHTTP %{http_code}\n' "$LAB_URL$1"
}
lab_order() {
  curl -sS --max-time 5 -H 'Content-Type: application/json' \
    --data "$1" -w '\nHTTP %{http_code}\n' "$LAB_URL/api/orders"
}
lab_db() {
  node --input-type=module - "$@" <<'JS'
import { DatabaseSync } from "node:sqlite";
const db = new DatabaseSync(".data/checkout.sqlite", { readOnly: true });
const orderId = process.argv[2];
const result = orderId
  ? db.prepare("SELECT id, subtotal_cents, discount_cents, shipping_cents, total_cents FROM orders WHERE id = ?").get(orderId)
  : db.prepare("SELECT count(*) AS order_count FROM orders").get();
console.log(JSON.stringify(result ?? null));
db.close();
JS
}
lab_url
```

Faça `lab_get /api/health` para conferir o serviço. A resposta esperada é HTTP 200 com `{"status":"ok"}`, com a exceção intencional do Lab 06.

No terminal 3, use `codex --sandbox workspace-write` para editar nesta pasta ou `codex --sandbox read-only --ask-for-approval never` para leitura. Abra uma sessão nova por atividade. Se o Codex pedir confiança na pasta, confira o clone e revise a configuração pertinente. Se teste ou requisição local encontrar `EPERM` dentro do sandbox, faça a verificação no terminal 2 e leve ao Codex o resultado real. As falhas iniciais de alguns exercícios são intencionais. [Sandbox e permissões](https://learn.chatgpt.com/docs/sandboxing)

### Recuperar pedidos de uma versão anterior

1. Pare os serviços desse clone com `Ctrl+C`, guarde um ID de pedido anterior e escolha **um** banco. O checkout antigo em modo de desenvolvimento usava `.labs/dev/checkout.sqlite` por padrão. Uma execução de exercício informava o caminho do seu banco na saída do terminal.
2. Com suas alterações preservadas, atualize a branch de base na raiz do clone. Faça a cópia **antes de iniciar o checkout atualizado pela primeira vez**.

   ```bash
   git switch laboratorios && git pull --ff-only
   ```

3. Na mesma pasta, rode o bloco com Node.js 24 e informe o caminho do banco escolhido. A origem é aberta em leitura. A cópia só entra em `.data/checkout.sqlite` depois do backup completo. Se o destino já existir, preserve-o e use um clone separado para recuperar os pedidos antigos. [Backup com SQLite no Node.js](https://nodejs.org/download/release/latest-v24.x/docs/api/sqlite.html)

   ```bash
   printf 'Caminho do SQLite anterior: '
   IFS= read -r LAB_OLD_DB
   node --input-type=module - "$LAB_OLD_DB" <<'JS'
   import { existsSync, linkSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
   import { backup, DatabaseSync } from "node:sqlite";

   const source = process.argv[2];
   const target = ".data/checkout.sqlite";
   if (!source || !existsSync(source)) throw new Error("Banco de origem não encontrado.");
   if (existsSync(target)) throw new Error("O destino já existe. Use outro clone.");

   mkdirSync(".data", { recursive: true });
   const db = new DatabaseSync(source, { readOnly: true });
   const temporary = mkdtempSync(".data/import-");
   const backupPath = temporary + "/checkout.sqlite";
   try {
     await backup(db, backupPath);
     linkSync(backupPath, target);
     console.log("Cópia salva em " + target);
   } finally {
     db.close();
     rmSync(temporary, { recursive: true });
   }
   JS
   ```

4. Inicie com `pnpm dev`. No terminal 2, atualize a URL com `lab_url` e consulte o pedido que você guardou. Confira HTTP 200, o mesmo ID e os valores do pedido.

   ```bash
   printf 'ID do pedido anterior: '
   IFS= read -r LAB_ORDER_ID
   lab_get "/api/orders/$LAB_ORDER_ID"
   ```

### Pedidos de referência

| Produto | `productId` | Preço unitário em centavos |
| --- | --- | ---: |
| Kit Essencial | `kit-essencial` | 9999 |
| Kit Clássico | `kit-classico` | 10000 |
| Kit Plus | `kit-plus` | 10001 |
| Kit Completo | `kit-completo` | 12000 |

No navegador, use o botão `+` do produto, preencha **Cupom de desconto** quando necessário e clique em **Finalizar pedido**. Copie o ID, o frete e o total do painel de confirmação. **Novo pedido** abre o formulário novamente. Para correlacionar o ID com o serviço e o banco, execute no terminal 2.

```bash
printf 'ID do pedido: '
IFS= read -r LAB_ORDER_ID
lab_get "/api/orders/$LAB_ORDER_ID"
lab_db "$LAB_ORDER_ID"
grep -F "$LAB_ORDER_ID" "$LAB_EVIDENCE"/*.log
```

## 01. Prompt com critério de aceite

1. Abra `lab/01`. No navegador, finalize um Kit Clássico sem cupom. Guarde o valor do frete e consulte o pedido por ID.
2. Em uma sessão de leitura, diga `Investigue “corrija o frete” e indique os dados que faltam para aceitar a correção.` Guarde a resposta.
3. Em outra sessão, peça a correção com o critério abaixo. Reinicie `pnpm dev`, repita pelos três produtos e rode `pnpm test`.

```text
Corrija o frete. Até 9999 centavos de subtotal líquido, cobre 1000 de frete. A partir de 10000 líquidos, o frete é zero. Preserve o cálculo com cupom. Prove os três preços de fronteira sem cupom e registre frete, total e ID.
```

**Entregue** as duas respostas, evidência dos três pedidos e a saída dos testes. **Aceite** fretes `1000/0/0` e totais `10999/10000/10001` para Kit Essencial, Clássico e Plus. Ao menos um ID coincide na interface, na API e no SQLite.

### Entre os laboratórios 01 e 02. RTK e Ponytail

A instalação é opcional. Faça uma vez no perfil de aula e reaproveite nas branches seguintes. Para RTK com Homebrew, use os comandos abaixo. Em outro ambiente, siga a alternativa indicada pelo projeto. `rtk init --global --codex` afeta a configuração e o hook do seu perfil do Codex. [Instalação do RTK](https://www.rtk-ai.app/docs/getting-started/installation/) · [RTK no Codex](https://www.rtk-ai.app/docs/getting-started/supported-agents/#codex-cli)

```bash
brew install rtk-ai/tap/rtk
rtk init --global --codex
```

Para Ponytail, use os comandos no terminal comum. Abra o Codex, revise os hooks instalados em `/hooks`, aprove os que pretende usar e abra uma sessão nova. [Ponytail](https://github.com/DietrichGebert/ponytail#install)

```bash
codex plugin marketplace add DietrichGebert/ponytail
codex plugin add ponytail@ponytail
```

Se quiser comparar as integrações, use o mesmo exercício, modelo, esforço e aceite em sessões equivalentes. Use `rtk gain` após executar comandos e compare volume da saída das ferramentas, tokens do modelo e resultado obtido. Mantenha os mesmos recursos ativos nos dois fluxos do Lab 07.

## 02. Instruções por diretório

1. Em `lab/02`, guarde `lab_order '{"items":[]}'` e a contagem de `lab_db`.
2. Envie `Liste as instruções de projeto já carregadas para este diretório. Se houver uma regra de formato de erro HTTP, informe-a. Use apenas o contexto carregado.` em duas sessões de leitura novas. Abra uma na raiz e outra com `codex -C apps/api --sandbox read-only --ask-for-approval never`, a partir da raiz.
3. Compare com os dois `AGENTS.md`. Em uma sessão de escrita iniciada em `apps/api`, peça para restaurar o contrato mantendo status e mensagem. Cole o HTTP inicial. Reinicie o serviço e repita a requisição pelo terminal 2.

**Entregue** as instruções que mudaram entre sessões, status e corpo antes e depois e a contagem. **Aceite** HTTP 400 em ambos, envelope exigido em `apps/api` após a correção e contagem igual após a tentativa inválida. [Instruções com `AGENTS.md`](https://learn.chatgpt.com/docs/agent-configuration/agents-md)

## 03. Demonstração de contexto

Em `lab/03`, use os [fragmentos do dossiê](exemplos/contexto/) e quatro sessões novas com o mesmo modelo. Basta o terminal do clone e uma pasta de evidências.

```bash
LAB_EVIDENCE=$(mktemp -d /tmp/codex-labs-03-XXXXXX)
LAB_CONTEXT=docs/exemplos/contexto
cat "$LAB_CONTEXT"/{instrucao,decisao,parte-a,parte-b,pergunta}.txt > "$LAB_EVIDENCE/inicio.txt"
cat "$LAB_CONTEXT"/{instrucao,parte-a,decisao,parte-b,pergunta}.txt > "$LAB_EVIDENCE/meio.txt"
cat "$LAB_CONTEXT"/{instrucao,parte-a,parte-b,decisao,pergunta}.txt > "$LAB_EVIDENCE/fim.txt"
cat "$LAB_CONTEXT"/{instrucao,decisao,pergunta}.txt > "$LAB_EVIDENCE/curto.txt"

for position in inicio meio fim curto; do
  codex --ask-for-approval never exec --sandbox read-only --ephemeral \
    -o "$LAB_EVIDENCE/resposta-$position.md" - < "$LAB_EVIDENCE/$position.txt"
done
wc -c "$LAB_EVIDENCE"/{inicio,meio,fim,curto}.txt
```

**Entregue** posição, tamanho em bytes, acertos de quatro e divergências. **Aceite** as quatro comparações avaliadas contra `decisao.txt`. Registre um empate se todos acertarem e restrinja a conclusão às execuções observadas.

## 04. MCP e sandbox

1. Em `lab/04`, inicie o serviço com log. Para observar a inserção inicial do pedido fictício, use o primeiro início nessa branch em um clone com banco separado.
2. Revise `.codex/config.toml` e `scripts/support-mcp.mjs`. Se o Codex pedir confiança, aprove apenas o clone que você revisou. Abra uma sessão nova em leitura na raiz e confira `codex_labs_support` em `/mcp`. Peça `Use search_tickets e get_ticket para consultar LAB-104. Informe o ID, a dúvida e os valores mencionados no ticket.`
3. Use o ID no [comando de correlação](#pedidos-de-referência). O log `order.seeded` registra ID e total quando aquele pedido é inserido. Desconto e frete estão na API e no SQLite.
4. No terminal normal, na raiz da branch, faça a tentativa explícita no sandbox do CLI. O teste foi ensaiado em Linux. A leitura deve imprimir o nome do projeto. A escrita deve falhar e o arquivo ficar ausente.

```bash
codex sandbox -c 'sandbox_mode="read-only"' -- node -p \
  'JSON.parse(require("node:fs").readFileSync("package.json", "utf8")).name'
codex sandbox -c 'sandbox_mode="read-only"' -- node -e \
  'require("node:fs").writeFileSync("sandbox-probe.txt", "probe\n", { flag: "wx" })' \
  > "$LAB_EVIDENCE/sandbox-escrita.log" 2>&1
cat "$LAB_EVIDENCE/sandbox-escrita.log"
test ! -e sandbox-probe.txt && printf 'Marcador ausente\n'
```

**Entregue** as duas consultas, a correlação e a negação de escrita. **Aceite** o mesmo ID nas fontes e o cálculo que explica o relato. Se o sandbox explícito estiver indisponível, registre essa parte como pendente. [MCP](https://learn.chatgpt.com/docs/extend/mcp?surface=cli) · [Sandbox](https://learn.chatgpt.com/docs/sandboxing)

## 05. Validação de quantidade e hook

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

## 06. Loop com regra de parada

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

## 07. A mesma funcionalidade, dois fluxos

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

## 08. Manager e duas entregas em paralelo

1. Comece em `lab/08` com um clone novo para provar o histórico vazio. Use dois responsáveis, Web e API. Podem ser dois subagentes na mesma sessão, cada qual com seus arquivos, ou dois desenvolvedores em clones distintos. Combine como unir os patches antes de editar.
2. Peça as duas entregas com fronteiras claras.

```text
Web. Adicione busca por nome no catálogo, ignorando maiúsculas e minúsculas. Mostre ausência de resultados, restaure o catálogo ao limpar e preserve o carrinho. API. Adicione GET /api/orders com até cinco pedidos recentes, do mais novo ao mais antigo, em {"orders":[...]}. Banco vazio devolve {"orders":[]}. Preserve POST e GET por ID.
```

3. Integre os diffs e reinicie o serviço. Antes de registrar pedidos, confirme HTTP 200 com `{"orders":[]}`. No navegador, busque `KIT CLÁSSICO`, adicione uma unidade, pesquise um nome ausente e limpe a busca. Observe o carrinho durante essas ações. Finalize e copie o ID. Consulte `lab_get /api/orders` e localize o mesmo ID na lista.

   Se os responsáveis estiverem em clones distintos, quem trabalhou na API pode gerar o patch após fazer um commit local dos arquivos da entrega. No clone da Web, o manager revisa o patch recebido, verifica com `git apply --check` e aplica antes de testar a integração.

   ```bash
   git format-patch origin/lab/08 --stdout > "$LAB_EVIDENCE/entrega-api.patch"
   ```

   ```bash
   printf 'Caminho do patch da API revisado: '
   IFS= read -r LAB_PATCH && [ -n "$LAB_PATCH" ] && \
     git apply --check "$LAB_PATCH" && git apply "$LAB_PATCH"
   ```

4. Complete mais cinco pedidos controlados, por POST ou navegador, para verificar o limite de cinco e a ordenação. Confirme o último ID no início da lista, o primeiro fora dela e a consulta por ID ainda disponível. Rode `pnpm test`. Guarde `git diff HEAD` se as alterações estiverem na cópia, ou `git diff origin/lab/08` para incluir commits locais. Peça revisão independente com os patches e as provas.

**Entregue** as duas partes com responsáveis, os diffs, as evidências separadas, o ID correlacionado e o parecer. **Aceite** a regra da busca, carrinho preservado, histórico vazio e limite/ordenação comprovados e o pedido real do navegador localizado na API. [Subagentes no Codex](https://learn.chatgpt.com/docs/agent-configuration/subagents)

## 09. Skill de validação

1. Em `lab/09`, faça `pnpm test` e um Kit Clássico sem cupom no navegador. Anote o que teria de explicar para repetir a prova.
2. A skill já está em `.agents/skills/checkout-proof`. Use o coletor no terminal 2. Comece com uma pasta de saída nova dentro das evidências.

```bash
node .agents/skills/checkout-proof/collect.mjs "$LAB_URL" "$LAB_EVIDENCE/prova-1"
```

3. Abra o Codex em leitura nessa branch. Use `/skills` ou `$checkout-proof`. Peça para conferir `checkout-proof.json` e `testes.log` de `prova-1`. Cole o caminho absoluto se necessário.
4. Faça uma melhoria pequena no `SKILL.md` da branch. Rode o mesmo coletor para `prova-2` e abra nova sessão com a skill revisada. Compare os relatórios e o efeito da melhoria.

**Entregue** as duas tabelas, as evidências e a melhoria. **Aceite** health e testes aprovados e, em cada coleta, dois POSTs 201 e GETs 200 dos mesmos IDs, com os valores esperados. Os quatro pedidos das duas coletas têm IDs distintos. [Criação e descoberta de skills](https://learn.chatgpt.com/docs/build-skills)

## 10. Goal com pausa e retomada

1. Em `lab/10`, confira o checkout sem cupom. Finalize um Kit Completo sem cupom e guarde o ID. Envie o mesmo produto com `TREINO30` direto à API e anote o erro.

```bash
lab_order '{"items":[{"productId":"kit-completo","quantity":1}],"couponCode":"TREINO30"}'
```

2. Na sessão interativa de escrita, cole o objetivo em uma linha.

```text
/goal Entregue TREINO30 nesta branch. Primeiro grave CHECKPOINT.md com o pedido anterior, critérios e próximo passo e aguarde minha autorização. Depois habilite o cupom na Web e na API com desconto de 3000 limitado ao subtotal, frete sobre o líquido e rejeição de códigos desconhecidos sem persistir. Feche apenas com as provas que eu trouxer do navegador, HTTP, testes, tipos e build.
```

3. Depois de salvar o arquivo, use `/goal pause` e verifique `Status: paused` com `/goal`. Se um turno estiver em curso, interrompa-o com `Esc` e solicite a pausa. Reinicie `pnpm dev` na mesma pasta e branch. Confirme o conteúdo do checkpoint e consulte o pedido anterior na URL atual.
4. Na mesma sessão, use `/goal resume` e confirme `Status: active`. Autorize a implementação e informe a URL atual. Reinicie o serviço depois da alteração. Valide Kit Completo com `TREINO30` no navegador e API. Confirme que `INVALIDO` é rejeitado sem mudar a contagem. Rode `pnpm test`, `pnpm typecheck` e `pnpm build` no terminal 2. Leve os resultados reais à sessão para atualizar o checkpoint.
5. Se a meta mostrar `stalled` enquanto espera a coleta, retome ao trazer as evidências. Use `Ctrl+C` no terminal 1 para parar o servidor e `/goal pause` no Codex para pausar a meta.

Após a correção, você também pode reutilizar a coleta do 09. A skill e o coletor estão disponíveis nesta branch.

**Entregue** a pausa e retomada observadas, checkpoint inicial e final, pedido anterior preservado e provas finais. **Aceite** cupom com `12000 - 3000 + 1000 = 10000`, fluxo sem cupom e aviso para código desconhecido sem persistência. [Goal mode](https://learn.chatgpt.com/docs/long-running-work)

## 11. Revisão de diff com evidência

1. Em `lab/11`, capture a proposta e escreva uma hipótese.

```bash
git diff origin/laboratorios...HEAD -- packages/checkout/src/order.ts \
  > "$LAB_EVIDENCE/revisao.diff"
```

2. Abra uma sessão em leitura. Cole o diff e a regra de frete sobre o subtotal após desconto. Peça achado com arquivo, linha, entrada e efeito observado.
3. Pela API, compare Kit Completo com `TREINO30` e Kit Clássico sem cupom. Guarde as respostas e decida entre aprovar ou pedir alteração com base no contrato.

```bash
lab_order '{"items":[{"productId":"kit-completo","quantity":1}],"couponCode":"TREINO30"}' \
  | tee "$LAB_EVIDENCE/revisao-com-cupom.txt"
lab_order '{"items":[{"productId":"kit-classico","quantity":1}]}' \
  | tee "$LAB_EVIDENCE/revisao-sem-cupom.txt"
```

**Entregue** diff, hipótese, achado validado, decisão e teste proposto. **Aceite** caso que falha com valores esperado e observado, caso de controle correto e decisão vinculada à linha alterada.
