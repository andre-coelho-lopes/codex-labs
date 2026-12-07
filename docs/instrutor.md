# Guia do instrutor

Use este guia com o [roteiro do aluno](aluno.md), o [checklist de preparo e triagem](checklist.md) e a [apresentação Engenharia com Agentes](https://docs.google.com/presentation/d/1nf5k-P-q9xaWqAPpITQBeQmw8VfdQ2t8TVl_fT9kwkY). Reserve 5 h 10 min para as atividades e 5 min extras para os slides de contexto, além da instalação e dos intervalos.

Antes da aula, ensaie o início rápido e confira autenticação e cota. No checkout base, confirme nove testes aprovados, o catálogo e um pedido com `TREINO30`. Na cópia funcional, espere oito testes aprovados e um ignorado por fazer a transformação original só na base. Registre a etapa como pendente quando a política ou a versão impedir um recurso do Codex e prossiga com as verificações locais pela API e pelos arquivos. [Comandos do Codex CLI](https://learn.chatgpt.com/docs/developer-commands?surface=cli)

Em cada atividade, mantenha um terminal para o serviço na raiz, um para os comandos normais na cópia e outro para o Codex. Anote o `runId` e mantenha as evidências em `/tmp`. Use `Ctrl+C` para encerrar o serviço e `resume` com o mesmo ID para recarregar código. Atualize as URLs pelo JSON novo antes de retestar. O comando `start` cria outra cópia.

Para cada item, registre o cenário, o resultado observado e a referência da evidência. Um critério sem evidência fica pendente. Na demonstração 03, avalie o desenho e o registro da comparação, inclusive quando todos os resultados coincidirem.

## 01. Prompt com critério de aceite · 25 min

**Apresentação** · Turno isolado e critério verificável, slides 2–3.

O checkpoint modifica a comparação no frete, em `packages/checkout/src/order.ts`, para `discountedSubtotal > 10000`. O Kit Clássico válido retorna `shippingCents: 1000` e `totalCents: 11000` antes da correção. Restabeleça `discountedSubtotal >= 10000`.

| Caso sem cupom | Frete antes | Frete corrigido | Total corrigido |
| --- | ---: | ---: | ---: |
| Kit Essencial | 1000 | 1000 | 10999 |
| Kit Clássico | 1000 | 0 | 10000 |
| Kit Plus | 0 | 0 | 10001 |

Compare o ID do pedido corrigido no navegador, `GET /api/orders/:id` e `SELECT ... FROM orders WHERE id = ?`. O aceite exige as três bordas e a suíte aprovada. Se o aluno corrigiu o número bruto, questione como provar que o cupom continua influenciando o frete. Kit Completo com `TREINO30` é o controle de `shippingCents: 1000` e `totalCents: 10000`.

## 02. Instruções por diretório · 25 min

**Apresentação** · Hierarquia de ingestão e regras do projeto, slides 4 e 9.

Na raiz da cópia, o `AGENTS.md` dá os comandos gerais e delimita os dados fictícios. Em `apps/api`, `AGENTS.md` especifica o envelope da API e a prova direta por HTTP. Inicie as duas sessões dentro do clone para conferir o carregamento por diretório. A regra de conhecimento do formato deve aparecer no diagnóstico da sessão iniciada em `apps/api`.

`POST /api/orders` com `{"items":[]}` produz 400. O checkpoint envia `{"code":"ITEMS_REQUIRED","message":"Selecione ao menos um item."}`. Restaure `sendError` em `apps/api/src/server.ts` para usar `{ error: { code, message } }`. Aplique ao ponto de serialização compartilhado e confirme que o status permanece 400. A contagem de `orders` deve permanecer igual após a tentativa inválida.

Se as duas sessões reportarem o mesmo escopo, peça o diretório inicial de cada uma, confira `git rev-parse --show-toplevel` e compare os dois `AGENTS.md`. Se houver `listen EPERM`, use o terminal de verificação e entregue ao agente o HTTP anterior e posterior. [Descoberta de instruções](https://learn.chatgpt.com/docs/agent-configuration/agents-md)

## 03. Demonstração de contexto · 15 min

**Apresentação** · Contexto longo e posição da informação, slide 5.

**Antes da demo · 2 min extras.** Para RTK, compare os bytes da saída bruta e filtrada do mesmo comando. Para Ponytail, compare os tokens de saída de sessões com a mesma tarefa e o mesmo critério de aceite. O número de Ponytail no slide vem do benchmark com Claude Code. [Slide 6](https://docs.google.com/presentation/d/1nf5k-P-q9xaWqAPpITQBeQmw8VfdQ2t8TVl_fT9kwkY/edit#slide=id.codex_contexto_ferramentas) · [RTK](https://github.com/rtk-ai/rtk/blob/develop/docs/usage/FEATURES.md) · [Ponytail](https://github.com/DietrichGebert/ponytail)

As quatro respostas devem ser avaliadas contra a mesma ficha. Dê um ponto para cada campo correto, aceitando variação de pontuação e grafia dos horários que preserve os valores.

| Campo | Resposta |
| --- | --- |
| Decisão | `EXP-67` |
| Janela | 14h20 às 14h50 |
| Código | `LTS-RIO-761` |
| Condição | Lacre lilás intacto |

Os três prompts longos contêm os mesmos registros e devem ter o mesmo tamanho em bytes. O curto mantém instrução, decisão e pergunta. Se as respostas forem idênticas, a observação válida é que as quatro execuções acertaram. Se houver variação, localize o campo divergente, preserve os prompts e discuta repetição com idêntica configuração antes de generalizar. Bytes são uma métrica do arquivo usado pelo exercício.

**Depois da demo · 3 min extras.** Use uma sessão de exemplo com `model_auto_compact_token_limit = 256000`. Ao atingir o limiar, o Codex compacta o histórico. Mostre como voltar ao trabalho do 10 pelo `CHECKPOINT.md`, com o `runId`, o último pedido confirmado e a próxima validação pendente. [Slide 7](https://docs.google.com/presentation/d/1nf5k-P-q9xaWqAPpITQBeQmw8VfdQ2t8TVl_fT9kwkY/edit#slide=id.codex_contexto_compactacao) · [Configuração do Codex](https://learn.chatgpt.com/docs/config-file/config-reference)

Use o slide 8 como consulta de instalação e configuração dentro dos mesmos 5 min. RTK e Ponytail são recursos opcionais para os exercícios. [Slide 8](https://docs.google.com/presentation/d/1nf5k-P-q9xaWqAPpITQBeQmw8VfdQ2t8TVl_fT9kwkY/edit#slide=id.codex_contexto_instalacao)

## 04. MCP e sandbox · 25 min

**Apresentação** · Integração, filesystem e sandbox, slide 10.

O servidor `scripts/support-mcp.mjs` expõe `search_tickets` e `get_ticket` por STDIO. A busca por `LAB-104` leva ao ticket com o pedido `00000000-0000-4000-8000-000000000104`. No primeiro início, o pedido é inserido e emitido como `order.seeded`. Em retomadas, consulte a mesma linha no log inicial.

`GET /api/orders/00000000-0000-4000-8000-000000000104` devolve subtotal `12000`, desconto `3000`, frete `1000` e total `10000`. `lab_db` com o mesmo ID retorna a linha persistida com esses valores. O pedido teve R$ 90,00 de subtotal após desconto, por isso foi cobrado R$ 10,00 de frete.

Confira as duas ferramentas em `/mcp`, as consultas no chat e o pedido na API e no SQLite. A linha de log `order.seeded` registra o ID e o total. No teste de permissões, o comando explícito `codex sandbox` do guia, no terminal comum, deve ler `package.json` e negar a escrita. No Linux ensaiado, a tentativa devolveu `EROFS` e o marcador ficou ausente. Use esses resultados para avaliar as ferramentas expostas pelo MCP e as permissões do comando local. Se o sandbox explícito estiver indisponível, registre essa etapa como pendente. [MCP](https://learn.chatgpt.com/docs/extend/mcp?surface=cli) · [Sandbox](https://learn.chatgpt.com/docs/sandboxing)

## 05. Validação de quantidade e hook · 30 min

**Apresentação** · Regras no código, testes e hooks, slide 11.

O checkpoint enfraquece a validação de `quantity` em `apps/api/src/validation.ts`. Com `kit-classico`, `0` cria pedido de `1000` centavos e `0.5` cria pedido de `6000` centavos. O uso desse produto assegura que ambas as entradas produzam subtotal inteiro e atravessem a persistência antes da correção.

Gabarito da condição de rejeição em `parseOrderInput`.

```typescript
typeof quantity !== "number" || !Number.isInteger(quantity) || quantity < 1 || quantity > 99
```

Depois da correção, as duas entradas retornam HTTP 400, `QUANTITY_INVALID`, e a contagem permanece igual. Com `quantity: 2`, o total é `20000`, com frete zero. `node --test tests/quantity.test.ts` deve executar casos focados e retornar código zero. Pergunte qual parte garante a tentativa direta contra a API e qual verifica a regressão depois.

O exemplo `Stop` inicia o teste focado com timeout. Com falha e `stop_hook_active: false`, retorna `decision: "block"` e um motivo. Codex usa esse motivo para continuar o turno. Com a falha já em uma continuação, retorna `systemMessage` e deixa o turno encerrar com a pendência. Com teste aprovado e caso executado, retorna a mensagem de aprovação. Para validar o estado de continuação em uma cópia 05 ainda com falha, depois de instalar o script rode o comando abaixo. [Evento `Stop`](https://learn.chatgpt.com/docs/hooks#stop)

```bash
node -p 'JSON.stringify({cwd:process.cwd(),stop_hook_active:true})' \
  | node .codex/hooks/check-quantity.mjs
```

## 06. Loop com regra de parada · 30 min

**Apresentação** · Goal, Action, Check e Adjust e limites de repetição, slides 12–13.

Na primeira rodada, `GET /api/health` e `POST /api/orders` retornam 503 com `CHECKOUT_UNAVAILABLE`. A interface mantém acesso ao catálogo. O registro deve conter objetivo de criar pedido, tentativa no navegador, duas sondagens de health e a parada por serviço indisponível. Um novo POST poderia criar outro pedido se uma tentativa tivesse se completado sem resposta, por isso o roteiro limita a repetição ao health.

O bloco do aluno deve terminar com saída `1` depois de dois 503. Se `curl` falhar na conexão, o registro informa a falha de transporte e o código do comando. Antes de discutir a causa na aplicação, confira a URL e o processo do aluno.

Após autorizar a recuperação, restaure `const checkoutAvailable = true` em `apps/api/src/server.ts`. Pare e retome o mesmo ID. Use a nova URL. O health retorna 200 e o pedido com Kit Clássico chega a `totalCents: 10000`, com ID persistido. Peça ao aluno que aponte o resultado que muda a decisão entre parar e prosseguir.

## 07. Especificação antes do código · 30 min

**Apresentação** · Especificação dirigida por critérios de aceite, slide 17.

A spec deve dizer que o catálogo fornece os preços, o subtotal usa preço unitário multiplicado pela quantidade e os valores ficam em centavos. O backend normaliza espaços e caixa no cupom. Valor ausente ou vazio após normalização equivale a nenhum cupom. `TREINO30` desconta `min(3000, subtotalCents)` e o frete se baseia em `subtotalCents - discountCents`. Confira o erro `COUPON_INVALID` para códigos desconhecidos.

| Entrada | Subtotal | Desconto | Frete | Total | Aceite |
| --- | ---: | ---: | ---: | ---: | --- |
| Kit Clássico, sem cupom | 10000 | 0 | 0 | 10000 | HTTP 201 |
| Kit Completo, `TREINO30` | 12000 | 3000 | 1000 | 10000 | HTTP 201 |
| Kit Completo, `INVALIDO` | — | — | — | — | HTTP 400, contagem preservada |
| Produto sintético de 2500, `TREINO30` | 2500 | 2500 | 1000 | 1000 | Critério para `calculateOrder` |

Um critério completo para o cenário sintético explicita a entrada que permite o desconto limitado. Para avaliar a sequência, confira se o aluno escreveu os critérios antes de executar o fluxo e associou cada resultado do checkout à linha correspondente da spec.

## 08. Manager e subagentes · 35 min

**Apresentação** · Grafo e coordenação de subagentes, slides 15–16 e 18.

O agente da interface deve apontar o corpo de `POST /api/orders` em `apps/web/src/App.tsx`, que omite `couponCode`. No navegador, Kit Completo digitado com `TREINO30` fecha com desconto zero, frete zero e total `12000`. O agente de cálculo deve apontar `packages/checkout/src/order.ts`, onde o frete usa `subtotalCents` em vez de `discountedSubtotal`. O POST direto com cupom fecha com desconto `3000`, frete zero e total `9000`.

Restaure o envio do cupom quando preenchido e a comparação do subtotal líquido no cálculo. Na integração, o navegador e o curl devem produzir `3000`, `1000` e `10000`. Rode `pnpm test` no terminal de verificação. Compare os dois arquivos com as cópias salvas antes de editar. Os patches de `git diff --no-index` devem mostrar as duas mudanças, porque `.labs` é ignorado pelo Git. A revisão independente deve citar os patches, os dois novos resultados e qualquer efeito que precise de confirmação visual.

Discuta as dependências do grafo. As duas investigações podem começar com as mesmas entradas e evidências. A integração precisa das duas conclusões, e a revisão precisa do diff integrado e dos resultados. Use `/subagents` para conferir que a delegação aconteceu na sessão. [Subagentes](https://learn.chatgpt.com/docs/agent-configuration/subagents)

## 09. Skill de validação · 30 min

**Apresentação** · Fluxos repetitivos em skills, slides 9 e 19.

Confira a descoberta de `.agents/skills/checkout-proof/SKILL.md` e a invocação explícita nas duas sessões. A skill lê `checkout-proof.json` e `testes.log` de cada pasta e confere os valores. O coletor, executado no terminal comum, faz os pedidos. Se a coleta falhar, observe a mensagem e os passos parciais no JSON. Para uma nova coleta, use outra pasta de evidências.

Cada tabela final deve ter status de `pnpm test`, health, dois POSTs 201 e respectivos GETs 200 por ID. Kit Clássico sem cupom retorna `0/0/10000` e Kit Completo com `TREINO30` retorna `3000/1000/10000` em desconto, frete e total. Em cada cenário, compare o ID e os valores de POST e GET. As coletas geram quatro IDs distintos. Confira se a melhoria aparece no segundo relatório, por exemplo a inclusão da URL da execução no cabeçalho da tabela. [Criação de skills](https://learn.chatgpt.com/docs/build-skills)

## 10. Goal com pausa e retomada · 45 min

**Apresentação** · Objetivo mensurável, checkpoint em disco e validação, slide 14.

O estado inicial esconde o campo na interface e rejeita cupom não vazio na função de cálculo. Um pedido sem cupom confere o fluxo existente. O aluno deve registrar seu ID antes da pausa. O `CHECKPOINT.md` inicial pode ter esta estrutura.

| Campo | Conteúdo esperado antes da pausa |
| --- | --- |
| Execução | `runId` completo impresso pelo runner |
| Estado | Campo de cupom ausente e HTTP 400 `COUPON_UNAVAILABLE` ao enviar `TREINO30` |
| Próxima ação | Restaurar a entrada na interface e a regra no cálculo |
| Aceite | 12000 − 3000 + 1000 = 10000, inválido rejeitado e sem cupom preservado |
| Evidência pendente | Navegador, API, persistência e comandos de validação |

Confirme `Status: paused` na TUI antes de parar o serviço e `Status: active` após `/goal resume` na mesma sessão. Se houver turno ativo quando o aluno pedir a pausa, interrompa o turno, solicite a pausa pelo comando e confira o estado. Compare `CHECKPOINT.md` e o pedido após retomar o serviço com o mesmo `runId`. A solução restaura o campo e seu envio no `App.tsx`, valida `TREINO30` em `calculateOrder` e aplica `Math.min(3000, subtotalCents)`. O cálculo de frete usa o subtotal líquido. O código desconhecido volta a `COUPON_INVALID` com HTTP 400.

No ensaio, a meta chegou a `Status: stalled` enquanto aguardava evidências coletadas pelo aluno, e o pedido continuou consultável. Pause a meta durante a verificação externa ou use `/goal resume` na mesma sessão ao trazer as provas.

Após a implementação, verifique o pedido de R$ 100,00 com desconto e frete do cenário completo, o teste de regressão da aplicação do cupom, `pnpm test`, `pnpm typecheck` e `pnpm build`. O checkpoint final precisa conter as evidências e refletir o estado real do objetivo. [Goal mode](https://learn.chatgpt.com/docs/long-running-work)

## 11. Revisão de diff com evidência · 20 min

**Apresentação** · Responsabilidade humana na revisão, slide 20.

Achado esperado no diff de `packages/checkout/src/order.ts`. Priorize como erro funcional da cobrança. A condição de frete trocou `discountedSubtotal >= 10000` por `subtotalCents >= 10000`. Um Kit Completo de `12000` com `TREINO30` tem subtotal líquido `9000`. O comportamento correto soma `1000` de frete e totaliza `10000`. A proposta retorna frete `0` e total `9000`. Kit Clássico sem cupom continua retornando frete `0` e total `10000`, o que explica por que só testar sem cupom deixaria a mudança passar.

O comentário de revisão deve apontar a linha do diff, a entrada que reproduz, os valores observados e o esperado. O teste proposto deve exercer desconto que mude o lado do limite e verificar `shippingCents` e `totalCents`. Aceite o exercício se o aluno justificar o pedido de alteração com esse cenário, mesmo quando o agente inicialmente encontrar outro ponto. [Revisão de código](https://learn.chatgpt.com/docs/code-review?surface=cli)
