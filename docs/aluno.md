# Guia do aluno

São dez laboratórios e uma demonstração, com 5 h 10 min de prática. Cada atividade começa em uma cópia preparada do mesmo checkout. Instale as dependências uma vez seguindo o [início rápido](../README.md).

| Atividade | Duração |
| --- | ---: |
| [01. Prompt com critério de aceite](#01-prompt-com-critério-de-aceite) | 25 min |
| [02. Instruções por diretório](#02-instruções-por-diretório) | 25 min |
| [03. Demonstração de contexto](#03-demonstração-de-contexto) | 15 min |
| [04. MCP e sandbox](#04-mcp-e-sandbox) | 25 min |
| [05. Validação de quantidade e hook](#05-validação-de-quantidade-e-hook) | 30 min |
| [06. Loop com regra de parada](#06-loop-com-regra-de-parada) | 30 min |
| [07. Especificação antes do código](#07-especificação-antes-do-código) | 30 min |
| [08. Manager e subagentes](#08-manager-e-subagentes) | 35 min |
| [09. Skill de validação](#09-skill-de-validação) | 30 min |
| [10. Goal com pausa e retomada](#10-goal-com-pausa-e-retomada) | 45 min |
| [11. Revisão de diff com evidência](#11-revisão-de-diff-com-evidência) | 20 min |

## Preparação comum

Confira primeiro o [checklist de preparo](checklist.md). Separe três terminais para as atividades com Codex.

| Terminal | Onde começa | O que executar |
| --- | --- | --- |
| 1. Serviço | Raiz do clone | Iniciar e retomar com `pnpm lab`. Mantenha aberto durante a atividade. |
| 2. Verificação | Raiz do clone, depois cópia da execução | Usar `curl`, SQLite, testes e diffs. |
| 3. Codex | Raiz da cópia, salvo quando o roteiro indicar outra pasta | Enviar prompts e usar os comandos interativos do Codex. |

No terminal 1, crie um diretório novo de evidências para cada atividade. Use o comando de início da atividade nesse terminal.

```bash
LAB_EVIDENCE=$(mktemp -d /tmp/codex-labs-XXXXXX)
printf '%s\n' "$LAB_EVIDENCE"
```

Nos terminais 2 e 3, na raiz do clone, cole o bloco abaixo. Use o mesmo diretório de evidências e a linha inteira do JSON com `"event":"runner.ready"` do terminal 1. O bloco entra na cópia indicada em `directory`. Abra no navegador o valor de `url` e use `apiUrl` para as chamadas HTTP.

```bash
export LAB_ROOT="$PWD"
printf 'Pasta de evidências: '
IFS= read -r LAB_EVIDENCE
export LAB_EVIDENCE

lab_read_startup() {
  local startup
  printf 'Linha JSON runner.ready: '
  IFS= read -r startup
  LAB_COPY=$(node -p 'JSON.parse(process.argv[1]).directory' "$startup")
  LAB_WEB_URL=$(node -p 'JSON.parse(process.argv[1]).url' "$startup")
  LAB_API_URL=$(node -p 'JSON.parse(process.argv[1]).apiUrl' "$startup")
  LAB_DB=$(node -p 'JSON.parse(process.argv[1]).database' "$startup")
  LAB_RUN_ID=$(node -p 'JSON.parse(process.argv[1]).runId' "$startup")
  export LAB_COPY LAB_WEB_URL LAB_API_URL LAB_DB LAB_RUN_ID
  cd "$LAB_COPY"
}

lab_order() {
  curl -sS --max-time 5 -H 'Content-Type: application/json' \
    --data "$1" -w '\nHTTP %{http_code}\n' "$LAB_API_URL/api/orders"
}

lab_db() {
  node --input-type=module - "$LAB_DB" "$@" <<'JS'
import { DatabaseSync } from "node:sqlite";
const [databasePath, orderId] = process.argv.slice(2);
const db = new DatabaseSync(databasePath, { readOnly: true });
const result = orderId
  ? db.prepare("SELECT id, subtotal_cents, discount_cents, shipping_cents, total_cents FROM orders WHERE id = ?").get(orderId)
  : db.prepare("SELECT count(*) AS order_count FROM orders").get();
console.log(JSON.stringify(result ?? null));
db.close();
JS
}

lab_read_startup
```

Abra uma sessão nova no terminal 3 por atividade. Para alteração de código, use `codex --sandbox workspace-write`. Para leitura, use `codex --sandbox read-only --ask-for-approval never`. Se o CLI pedir confiança na pasta, confira o caminho da raiz Git e revise o clone antes de escolher. O laboratório 05 também pede a revisão do hook específico. Se o sandbox do agente impedir um `curl` ou teste com `EPERM`, execute no terminal 2 e leve ao Codex o status e a saída reais. [Sandbox e permissões](https://learn.chatgpt.com/docs/sandboxing)

As URLs impressas expiram quando o serviço é encerrado. Para retomar após alteração da API, copie o `runId` completo. Pressione `Ctrl+C` no terminal 1 e cole o bloco abaixo. No terminal 2, execute `lab_read_startup` com o novo JSON. Abra a nova `url` no navegador e informe a nova `apiUrl` ao Codex se a sessão já estiver aberta.

```bash
printf 'runId da execução: '
IFS= read -r LAB_RUN_ID
pnpm lab resume "$LAB_RUN_ID" 2>&1 | tee "$LAB_EVIDENCE/retomada.log"
```

O `runId` identifica a cópia e o banco. `start` sempre cria uma cópia nova. `resume` recupera a existente. Encerre os serviços com `Ctrl+C` ao terminar cada atividade e salve suas evidências em `LAB_EVIDENCE`.

O `pnpm test` na raiz passa com nove testes. Na cópia sem defeito ou já corrigida, espere oito aprovados e um ignorado com o motivo `Executado a partir da base para aplicar a transformação original.`. Alguns checkpoints começam com uma falha intencional. Reproduza o caso do exercício e repita o teste depois da correção.

### Pedidos de referência

| Produto | `productId` | Preço unitário em centavos |
| --- | --- | ---: |
| Kit Essencial | `kit-essencial` | 9999 |
| Kit Clássico | `kit-classico` | 10000 |
| Kit Plus | `kit-plus` | 10001 |
| Kit Completo | `kit-completo` | 12000 |

No navegador, adicione uma unidade pelo botão `+` do produto. Se o caso usar cupom, preencha **Cupom de desconto**. Clique em **Finalizar pedido** e leia o ID, o frete e o total no painel de confirmação. Clique em **Novo pedido** para começar outra compra.

No terminal, `lab_order` envia o corpo de um pedido à API e mostra a resposta e o status HTTP. Para correlacionar um pedido confirmado com a API, o SQLite e o log, informe o ID exibido.

```bash
printf 'ID do pedido: '
IFS= read -r LAB_ORDER_ID
curl -sS --max-time 5 -w '\nHTTP %{http_code}\n' "$LAB_API_URL/api/orders/$LAB_ORDER_ID"
lab_db "$LAB_ORDER_ID"
grep -F "$LAB_ORDER_ID" "$LAB_EVIDENCE"/*.log
```

## 01. Prompt com critério de aceite

**25 min.** Um cliente foi cobrado pelo frete com um subtotal de R$ 100,00 e nenhum cupom. Compare o que um pedido genérico comunica com o que um critério verificável especifica.

```bash
pnpm lab start 01 2>&1 | tee "$LAB_EVIDENCE/servico.log"
```

1. No navegador, finalize um Kit Clássico sem cupom e guarde o frete observado. Consulte o pedido pelo ID na API.
2. Em uma sessão de leitura, envie `Investigue o problema “corrija o frete”. Diga quais dados faltam para aceitar a correção e mantenha os arquivos intactos.` Guarde a resposta curta.
3. Abra outra sessão de escrita na mesma cópia e envie o prompt abaixo. Depois da alteração, retome o serviço.

```text
Corrija a cobrança de frete da cópia atual. Com subtotal líquido abaixo de 10000 centavos, cobre 1000 centavos de frete. Com subtotal líquido igual ou superior a 10000, o frete é zero. Localize a causa e preserve o comportamento do cupom. Prove a mudança com uma unidade de kit-essencial, kit-classico e kit-plus sem cupom. Registre frete, total e ID de cada pedido. Depois rode pnpm test e informe o status.
```

**Entregue** as duas respostas, três casos pós-correção com evidência HTTP ou visual e pelo menos um ID também encontrado na API e no banco. **Aceite** fretes `1000`, `0`, `0` e totais `10999`, `10000`, `10001`, respectivamente. Explique qual requisito verificável faltava no pedido genérico.

## 02. Instruções por diretório

**25 min.** O checkout precisa voltar a exibir de forma consistente os erros de API. Use a instrução específica do backend para descobrir o formato que o consumidor espera.

```bash
pnpm lab start 02 2>&1 | tee "$LAB_EVIDENCE/servico.log"
```

1. Na cópia, execute `lab_order '{"items":[]}' | tee "$LAB_EVIDENCE/erro-antes.txt"` e guarde o status e o corpo.
2. Abra uma sessão de leitura na raiz da cópia e outra em `apps/api` com `codex -C "$LAB_COPY/apps/api" --sandbox read-only --ask-for-approval never`. Envie o mesmo prompt para as duas sessões.

```text
Em uma resposta de diagnóstico, liste as instruções de projeto já carregadas para este diretório. Indique qual regra determina o formato de um erro HTTP. Se o formato não constar das instruções carregadas, diga que falta essa informação. Trabalhe em leitura e não procure outras instruções nesta etapa.
```

3. Compare as respostas com a orientação dos arquivos `AGENTS.md` na raiz da cópia e `apps/api/AGENTS.md`. Em uma sessão de escrita aberta em `apps/api`, cole o HTTP do passo 1 com o prompt. Faça a prova HTTP posterior no terminal 2.

```text
Restaure o contrato de erro HTTP do AGENTS.md deste diretório. Use a resposta HTTP anterior que anexei. Localize o ponto que monta o corpo e altere somente o necessário neste backend. Mantenha o status e a mensagem. Após salvar, eu vou retomar a API e repetir a requisição no terminal comum.
```

4. Retome a execução e repita a requisição, salvando em `erro-depois.txt`. Use `lab_db` antes e depois de uma nova requisição inválida para conferir se a contagem de pedidos se mantém.

**Entregue** a origem e escopo das duas instruções e os corpos HTTP antes e depois. **Aceite** HTTP 400 nos dois casos, envelope conforme a orientação do backend e contagem igual na requisição inválida. A descoberta automática parte da raiz do projeto até o diretório inicial, por isso execute a atividade dentro do clone e inicie sessões distintas. [Instruções com `AGENTS.md`](https://learn.chatgpt.com/docs/agent-configuration/agents-md)

## 03. Demonstração de contexto

**15 min.** Consulte um dossiê fictício em quatro sessões independentes. As três versões longas usam os mesmos registros, mudando a posição do registro que responde à tarefa. A quarta reduz o contexto ao registro pertinente.

```bash
pnpm lab start 03 2>&1 | tee "$LAB_EVIDENCE/servico.log"
```

Na cópia, use os [fragmentos de prompt](exemplos/contexto/) abaixo para montar e enviar as quatro mensagens. Use a mesma configuração de modelo nas quatro execuções. Feche o serviço quando terminar.

```bash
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

**Entregue** uma tabela com posição, tamanho em bytes, campos corretos de quatro e campos divergentes. Use `decisao.txt` para pontuar cada resposta depois da coleta. **Aceite** comparação das quatro mensagens incluindo uma observação sobre o efeito visto. Se todas acertarem, registre o empate e o tamanho diferente do contexto curto. A demonstração descreve as quatro execuções observadas.

## 04. MCP e sandbox

**25 min.** O suporte recebeu um relato sobre o cálculo de um pedido. Descubra o identificador pelo MCP e correlacione ticket, API, log e SQLite.

```bash
pnpm lab start 04 2>&1 | tee "$LAB_EVIDENCE/servico.log"
```

Na cópia, inicie o Codex com o servidor de suporte por STDIO e com permissão de leitura. As opções `-c` valem para a invocação.

```bash
LAB_MCP_ARGS=$(node -p 'JSON.stringify([process.cwd() + "/scripts/support-mcp.mjs"])')
codex --sandbox read-only --ask-for-approval never \
  -c 'mcp_servers.codex_labs_support.command="node"' \
  -c "mcp_servers.codex_labs_support.args=$LAB_MCP_ARGS" \
  -c 'mcp_servers.codex_labs_support.enabled_tools=["search_tickets","get_ticket"]' \
  -c 'mcp_servers.codex_labs_support.default_tools_approval_mode="approve"'
```

1. Em `/mcp`, confirme `codex_labs_support` e suas duas ferramentas de leitura. Envie o prompt.

```text
Use search_tickets e get_ticket do MCP codex_labs_support para consultar o ticket LAB-104. Traga o identificador do pedido, os valores mencionados no relato e a dúvida descrita. Limite a ação às ferramentas de consulta. Indique o que a API, o log e o banco podem comprovar sobre esse mesmo ID.
```

2. No terminal 2, na raiz da cópia, rode o teste explícito do sandbox do CLI. O bloco abaixo foi ensaiado no Linux. A leitura deve imprimir `codex-labs` e a escrita deve falhar com erro de permissão, como `EROFS`. Confirme a ausência do marcador. Se o sandbox explícito não estiver disponível no seu ambiente, registre a etapa pendente.

```bash
codex sandbox -c 'sandbox_mode="read-only"' -- node -p \
  'JSON.parse(require("node:fs").readFileSync("package.json", "utf8")).name' \
  | tee "$LAB_EVIDENCE/sandbox-leitura.log"
codex sandbox -c 'sandbox_mode="read-only"' -- node -e \
  'require("node:fs").writeFileSync("sandbox-probe.txt", "probe\n", { flag: "wx" })' \
  > "$LAB_EVIDENCE/sandbox-escrita.log" 2>&1
printf 'Saída da tentativa de escrita: %s\n' "$?"
cat "$LAB_EVIDENCE/sandbox-escrita.log"
test ! -e sandbox-probe.txt && printf 'Marcador ausente\n'
```

3. Use o ID retornado pelo MCP no [comando de correlação](#pedidos-de-referência). Compare o status e os valores da API e do SQLite. A linha `order.seeded` no log do primeiro início registra o ID e o total.

**Entregue** o resultado das duas consultas MCP, o mesmo ID no ticket, na API, no log e no SQLite, e a saída do teste do sandbox. **Aceite** o cálculo que esclarece o relato e a escrita negada com marcador ausente. Confira na API e no SQLite os valores de desconto e frete. [MCP no Codex CLI](https://learn.chatgpt.com/docs/extend/mcp?surface=cli) · [Sandbox](https://learn.chatgpt.com/docs/sandboxing)

## 05. Validação de quantidade e hook

**30 min.** Um pedido deve aceitar quantidades inteiras de 1 a 99. Proteja a entrada HTTP, exerça o teste focado e use um hook de fim de turno para sinalizar regressões.

```bash
pnpm lab start 05 2>&1 | tee "$LAB_EVIDENCE/servico.log"
```

1. Rode os dois pedidos abaixo e guarde o resultado. O Kit Clássico tem preço par em centavos e expõe a fração `0.5` sem arredondamento.

```bash
for quantity in 0 0.5; do
  lab_order "{\"items\":[{\"productId\":\"kit-classico\",\"quantity\":$quantity}]}" \
    | tee "$LAB_EVIDENCE/quantidade-antes-$quantity.txt"
done
```

2. Na cópia, leia os [materiais do hook](exemplos/hooks/). Rode a amostra com um evento `Stop` sintético antes da correção. O comando encaminha o texto do programa ao Node como módulo e preserva `stdin` para o evento.

```bash
node -p 'JSON.stringify({cwd:process.cwd(),stop_hook_active:false})' \
  | node --input-type=module -e "$(cat docs/exemplos/hooks/check-quantity.mjs.txt)" \
  | tee "$LAB_EVIDENCE/hook-antes.json"
```

3. Instale somente na cópia 05. Abra uma sessão de escrita na raiz da cópia. Se a TUI abrir a revisão no início, selecione o evento `Stop`. Você também pode abrir `/hooks`. Confirme a origem do hook na cópia e o comando após ler o programa referenciado. Aprove apenas esse hook. O Codex avisa que hooks confiáveis podem executar fora do sandbox.

```bash
mkdir -p .codex/hooks
cp docs/exemplos/hooks/hooks.json .codex/hooks.json
cp docs/exemplos/hooks/check-quantity.mjs.txt .codex/hooks/check-quantity.mjs
codex --sandbox workspace-write
```

4. Cole os HTTP 201 do passo 1 junto com o prompt. Observe o `Stop` após a edição. Retome o serviço no terminal 1 com o mesmo `runId`. No terminal 2, execute `lab_read_startup` com o novo JSON `runner.ready` e repita os dois pedidos. Use `lab_db` antes e depois dos pedidos rejeitados, depois confirme que `quantity: 2` gera um pedido válido. Rode `node --test tests/quantity.test.ts` no terminal 2.

```text
Na fronteira HTTP do checkout, aceite apenas números inteiros entre 1 e 99 em quantity. Os pedidos com 0 e 0.5 retornaram HTTP 201 na reprodução que anexei. Preserve o código QUANTITY_INVALID e o envelope HTTP quando rejeitar. Corrija a validação. O hook Stop vai executar o teste focado e eu vou conferir HTTP e SQLite no terminal comum.
```

5. Repita o evento sintético com `node .codex/hooks/check-quantity.mjs` e guarde `hook-depois.json`. Registre o evento observado na sessão com hook ativo e desative-o em `/hooks` ao terminar.

**Entregue** HTTP antes e depois para `0` e `0.5`, contagem estável após os pedidos rejeitados, pedido válido, teste focado e saídas do hook. **Aceite** HTTP 400 e `QUANTITY_INVALID` nos dois casos inválidos, HTTP 201 no válido e teste aprovado com ao menos um caso executado. O hook pede outra passagem uma vez se o teste falhar e apresenta a pendência em uma continuação já solicitada. [Hooks do Codex](https://learn.chatgpt.com/docs/hooks)

## 06. Loop com regra de parada

**30 min.** A página abre, mas o serviço de pedidos está indisponível. Execute uma rodada com objetivo, ação, verificação e ajuste. Limite a duas verificações antes de registrar a dependência.

```bash
pnpm lab start 06 2>&1 | tee "$LAB_EVIDENCE/servico.log"
```

1. No navegador, tente finalizar um Kit Clássico sem cupom uma vez e guarde a mensagem. No terminal, rode as sondagens abaixo.

```bash
(
  set -o pipefail
  (
    for lab_attempt in 1 2; do
      if lab_status=$(curl -sS --max-time 3 -o "$LAB_EVIDENCE/health-$lab_attempt.json" \
        -w '%{http_code}' "$LAB_API_URL/api/health"); then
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

Neste checkpoint, espere dois HTTP 503 e saída `1` do bloco. Se o registro informar que faltou resposta HTTP completa, confira o processo e a URL antes de diagnosticar a aplicação.

2. Envie o prompt com a mensagem do navegador e os status observados. Finalize a rodada bloqueada mesmo que a primeira tentativa tenha sido rápida.

```text
O objetivo é confirmar um pedido real do Kit Clássico, quantidade 1, sem cupom. Avalie as duas sondagens de /api/health e a tentativa no navegador que anexei. Registre objetivo, ação, verificação observada e próximo ajuste. Se os dois checks indicarem indisponibilidade, encerre esta rodada com status bloqueado e indique o pré-requisito. Esta rodada permite somente diagnóstico.
```

3. Abra a segunda rodada com o prompt abaixo. Retome a mesma execução quando o ajuste estiver salvo, confirme `GET /api/health` com HTTP 200 e finalize um pedido de R$ 100,00 no navegador. Correlacione seu ID com o log e a API.

```text
Autorizo recuperar o serviço apenas na cópia atual. Identifique o motivo da indisponibilidade no código do checkpoint e aplique o menor ajuste local. Depois da retomada, aceite a rodada apenas com health HTTP 200 e pedido do Kit Clássico confirmado por HTTP e persistido. Use os resultados observados para fechar o registro.
```

**Entregue** o registro das duas rodadas, as duas sondagens 503, o 200 após retomada e o pedido confirmado. **Aceite** parada explícita após a segunda sondagem indisponível, recuperação na mesma execução e prova de persistência para o pedido final.

## 07. Especificação antes do código

**30 min.** Prepare uma especificação testável do cupom. Use o checkout já funcional para conferir a redação dos critérios.

```bash
pnpm lab start 07 2>&1 | tee "$LAB_EVIDENCE/servico.log"
```

1. Envie o prompt em uma nova sessão. Salve a spec em `spec-cupom.md` dentro do diretório de evidências.

```text
Escreva uma especificação para o cupom TREINO30 e critérios de aceite. Use centavos inteiros. O desconto de 3000 é limitado ao subtotal. O frete custa 1000 abaixo do subtotal líquido de 10000 e é grátis a partir de 10000 líquidos. Inclua cupom ausente, válido, inválido e um exemplo em que o desconto chega ao limite do subtotal. Um erro deve impedir persistência. Use uma tabela entrada, subtotal, desconto, frete, total e status. Entregue o texto da spec para eu aprovar. Mantenha os arquivos da aplicação intactos.
```

2. Feche as lacunas da spec e prove no navegador o Kit Completo com `TREINO30`. No terminal, envie um código desconhecido no campo `couponCode`. Guarde a contagem antes e depois. Prove também o Kit Clássico sem cupom.

```bash
lab_db
lab_order '{"items":[{"productId":"kit-completo","quantity":1}],"couponCode":"INVALIDO"}' \
  | tee "$LAB_EVIDENCE/cupom-invalido.txt"
lab_db
```

3. Registre o exemplo do desconto limitado ao subtotal como caso da função de cálculo com um produto sintético. O catálogo de aula começa em 9999 centavos, então use o valor sintético para o critério desse caso.

**Entregue** a spec e uma tabela rastreando três critérios a resultados reais, com o limite do desconto descrito à parte. **Aceite** Kit Completo `12000 - 3000 + 1000 = 10000`, Kit Clássico sem cupom `10000` com frete zero, cupom desconhecido HTTP 400 com `COUPON_INVALID` e contagem igual.

## 08. Manager e subagentes

**35 min.** O mesmo pedido com cupom retorna valores diferentes na interface e em uma chamada direta. Investigue as duas etapas em paralelo e junte os diagnósticos antes de editar.

```mermaid
flowchart LR
    M[Manager] --> A[Investigar interface]
    M --> B[Investigar cálculo]
    A --> I[Integrar diagnósticos]
    B --> I
    I --> V[Validar e revisar]
```

```bash
pnpm lab start 08 2>&1 | tee "$LAB_EVIDENCE/servico.log"
```

1. Finalize um Kit Completo com `TREINO30` no navegador e registre a resposta ou o estado visual. Compare com o POST direto.

```bash
lab_order '{"items":[{"productId":"kit-completo","quantity":1}],"couponCode":"TREINO30"}' \
  | tee "$LAB_EVIDENCE/direto-antes.txt"
```

2. Envie a instrução de delegação em uma sessão de leitura. Abra `/subagents` e acompanhe os dois filhos. Compartilhe o ID, a entrada e os campos observados, sem colar logs inteiros.

```text
Atue como manager desta investigação e use dois subagentes independentes em paralelo. Agente da interface: siga o cupom do campo até o JSON enviado pela tela. Agente do cálculo: siga o pedido HTTP com cupom da rota até o cálculo de frete. Cada um trabalha em leitura e devolve hipótese, arquivo e trecho, evidência e teste que confirmaria a hipótese. Aguarde as duas entregas, explique como elas se conectam e proponha a ordem de integração.
```

3. Antes de editar, salve os dois arquivos diagnosticados no diretório de evidências. Abra uma sessão de escrita na mesma cópia e cole os dois diagnósticos.

```bash
cp apps/web/src/App.tsx "$LAB_EVIDENCE/App.antes.tsx"
cp packages/checkout/src/order.ts "$LAB_EVIDENCE/order.antes.ts"
```

```text
Integre apenas as duas correções confirmadas, com um responsável por arquivo. Vou retomar o serviço e trazer a prova do navegador, do POST direto e dos testes para revisar a integração.
```

4. Retome o serviço, repita os dois caminhos e rode `pnpm test` no terminal 2. Gere os diffs abaixo. O Git ignora as cópias em `.labs`. Cada `git diff --no-index` retorna `1` quando encontra a diferença e grava o patch.

```bash
git diff --no-index -- "$LAB_EVIDENCE/App.antes.tsx" apps/web/src/App.tsx \
  > "$LAB_EVIDENCE/interface.diff"
git diff --no-index -- "$LAB_EVIDENCE/order.antes.ts" packages/checkout/src/order.ts \
  > "$LAB_EVIDENCE/calculo.diff"
```

5. Em uma sessão de leitura, anexe os patches e os resultados reais e peça a revisão.

```text
Delegue uma revisão independente em leitura dos dois patches anexados e dos resultados do navegador, POST direto e testes. Peça ao revisor achados com arquivo, efeito e evidência. Sintetize o parecer e indique os critérios ainda pendentes.
```

**Entregue** os dois diagnósticos, a síntese do manager, os resultados antes e depois, os dois patches e o parecer. **Aceite** as duas causas apontadas com evidência própria, ambos os caminhos confirmando desconto `3000`, frete `1000` e total `10000` após as mudanças, e revisão em leitura. [Subagentes no Codex](https://learn.chatgpt.com/docs/agent-configuration/subagents)

## 09. Skill de validação

**30 min.** Transforme um roteiro repetido em uma skill local. Compare o fluxo manual com duas execuções que invocam a mesma skill.

```bash
pnpm lab start 09 2>&1 | tee "$LAB_EVIDENCE/servico.log"
```

1. Faça `pnpm test` e valide um Kit Clássico sem cupom no navegador. Anote os passos que teria de explicar de novo em outra sessão.
2. Leia o exemplo [`checkout-proof`](exemplos/checkout-proof/SKILL.md) e instale somente na cópia 09. No terminal 2, execute a primeira coleta. O coletor grava `checkout-proof.json` e `testes.log` no diretório indicado. Use um diretório novo para repetir uma coleta. Em caso de falha, confira os resultados parciais e a mensagem.

```bash
mkdir -p .agents/skills/checkout-proof
cp docs/exemplos/checkout-proof/SKILL.md .agents/skills/checkout-proof/SKILL.md
node docs/exemplos/checkout-proof/collect.mjs "$LAB_API_URL" "$LAB_EVIDENCE/prova-1"
```

3. Abra o Codex em leitura na raiz da cópia. Use `/skills` ou invoque `$checkout-proof`. Informe o caminho absoluto de `prova-1` se a sessão não tiver acesso à variável `LAB_EVIDENCE`.

```text
$checkout-proof Confira checkout-proof.json e testes.log em prova-1 sob LAB_EVIDENCE. Entregue a tabela de verificação com status HTTP, valores esperados e observados, IDs e status dos testes. Trabalhe apenas com as evidências coletadas.
```

4. Faça uma melhoria curta no `SKILL.md` instalado para um passo que ficou ambíguo na primeira execução. No terminal 2, faça a segunda coleta. Abra uma sessão nova com a skill revisada, troque `prova-1` por `prova-2` e confira o efeito da melhoria.

```bash
node docs/exemplos/checkout-proof/collect.mjs "$LAB_API_URL" "$LAB_EVIDENCE/prova-2"
```

**Entregue** o `SKILL.md`, as tabelas das duas sessões e uma observação sobre a melhoria. **Aceite** os mesmos dois cenários nas duas coletas, cada qual com POST 201, GET 200 para o mesmo ID, equivalência dos valores e teste aprovado. Os quatro IDs representam pedidos distintos. Cada sessão da skill confere as duas respostas registradas por caso. [Criação e descoberta de skills](https://learn.chatgpt.com/docs/build-skills)

## 10. Goal com pausa e retomada

**45 min.** A cópia abre com o cupom indisponível. Use um objetivo persistente com critérios mensuráveis, um registro em disco e uma pausa controlada antes da implementação.

```bash
pnpm lab start 10 2>&1 | tee "$LAB_EVIDENCE/servico.log"
```

1. No navegador, confirme que o campo de cupom está ausente. Crie um pedido sem cupom e anote seu ID. Envie o mesmo produto com `TREINO30` pela API e guarde o status e o erro.

```bash
lab_order '{"items":[{"productId":"kit-completo","quantity":1}],"couponCode":"TREINO30"}' \
  | tee "$LAB_EVIDENCE/cupom-antes.txt"
```

2. Abra o Codex em modo de escrita na raiz da cópia. Cole o comando em uma só linha no campo de entrada do Codex.

```text
/goal Restaure o fluxo do cupom TREINO30 nesta cópia do checkout. Primeiro escreva CHECKPOINT.md com id da execução, sintomas, critérios, próximo passo e pendências. Avise quando o arquivo estiver pronto e aguarde minha autorização para editar a aplicação. Depois, aceite TREINO30 na interface e na API, aplique 3000 centavos de desconto limitado ao subtotal, calcule frete sobre o líquido e rejeite códigos desconhecidos sem persistir. Vou trazer do terminal comum e do navegador a prova de 12000 - 3000 + 1000 = 10000, a preservação de pedidos e as saídas de pnpm test, pnpm typecheck e pnpm build. Atualize CHECKPOINT.md com essas evidências e pendências antes de concluir. Limite alterações à cópia do exercício.
```

3. Quando o checkpoint estiver salvo, use `/goal pause`. Se um turno novo estiver em curso e a pausa estiver na fila, pressione `Esc` para interromper o turno e execute `/goal pause`. Confira `Status: paused` com `/goal` antes de parar o serviço. No terminal 2, salve uma cópia de `CHECKPOINT.md` em `LAB_EVIDENCE`.
4. Retome o serviço com o mesmo `runId`. Carregue o novo `runner.ready` no terminal 2, compare `CHECKPOINT.md` com a cópia salva e consulte o ID criado no passo 1 pela nova `apiUrl`. Confira os mesmos caminhos de `directory` e `database`.
5. Na mesma sessão do Codex, use `/goal resume`, confira `Status: active` com `/goal` e envie `Autorizo implementar na cópia atual. Releia CHECKPOINT.md e continue pelo próximo passo.` Cole a `apiUrl` atual. Após a correção, retome o serviço mais uma vez e atualize as URLs.
6. Valide Kit Completo com `TREINO30` no navegador e no HTTP. Troque o código por `INVALIDO` no pedido HTTP e confira a contagem de pedidos antes e depois. Rode `pnpm test`, `pnpm typecheck` e `pnpm build` no terminal 2. Cole os status, valores, IDs e caminhos das evidências para o Codex atualizar o checkpoint e fechar a meta.

**Entregue** o estado de pausa e retomada, a cópia inicial e final do checkpoint, a prova de preservação do pedido e os resultados de navegador, API, testes, tipos e build. **Aceite** objetivo pendente na pausa, retomada com o mesmo contexto e aceite dos cenários do prompt. `pnpm lab resume` recupera serviço e arquivos, enquanto `/goal resume` retoma o objetivo do Codex. [Trabalho de longa duração](https://learn.chatgpt.com/docs/long-running-work) · [Comandos do Codex CLI](https://learn.chatgpt.com/docs/developer-commands?surface=cli)

## 11. Revisão de diff com evidência

**20 min.** Revise uma alteração de cálculo como se fosse uma proposta recebida. Faça uma leitura humana do diff e confirme o impacto com um pedido real.

```bash
pnpm lab start 11 2>&1 | tee "$LAB_EVIDENCE/servico.log"
```

1. Na cópia, compare o arquivo da raiz original com o da execução. `git diff --no-index` retorna 1 quando encontra diferença. Leia o patch e escreva uma hipótese inicial.

```bash
git diff --no-index -- "$LAB_ROOT/packages/checkout/src/order.ts" \
  "$LAB_COPY/packages/checkout/src/order.ts" > "$LAB_EVIDENCE/revisao.diff"
cat "$LAB_EVIDENCE/revisao.diff"
```

2. Abra uma sessão de leitura e envie o prompt com o conteúdo do diff.

```text
Revise o diff anexado. O frete usa o subtotal após o desconto, com limite de 10000 centavos. Aponte achados com prioridade, arquivo, linha, entrada que reproduz e efeito no total. Compare a hipótese com um pedido real do Kit Completo com TREINO30. Diga também o que verificar em um pedido sem cupom. Faça somente revisão e proponha um teste de regressão para o achado.
```

3. Execute as duas entradas e guarde a resposta. Compare a linha apontada com o código na cópia. Decida se aprovaria a alteração com base nas evidências.

```bash
lab_order '{"items":[{"productId":"kit-completo","quantity":1}],"couponCode":"TREINO30"}' \
  | tee "$LAB_EVIDENCE/revisao-com-cupom.txt"
lab_order '{"items":[{"productId":"kit-classico","quantity":1}]}' \
  | tee "$LAB_EVIDENCE/revisao-sem-cupom.txt"
```

**Entregue** diff, sua hipótese, achado revisado, decisão e proposta de teste. **Aceite** achado com a linha alterada, caso que falha com valores esperado e observado, caso de controle que passa e decisão justificada pela diferença de comportamento.
