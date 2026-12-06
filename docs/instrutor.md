# Guia do instrutor

Use este guia com o [roteiro do aluno](aluno.md) e a [apresentação Engenharia com Agentes](https://docs.google.com/presentation/d/1nf5k-P-q9xaWqAPpITQBeQmw8VfdQ2t8TVl_fT9kwkY). O roteiro ocupa 5 h 10 min, mais instalação e intervalos.

Antes da aula, faça `pnpm run setup`, `pnpm test` e abra `pnpm dev`. Confirme o catálogo e um pedido com `TREINO30`. Garanta sessão autenticada no Codex CLI e acesso às ferramentas necessárias na turma. Confira `/mcp`, `/hooks`, `/subagents`, `/skills` e `/goal` nas atividades correspondentes. Algumas políticas gerenciadas restringem esses recursos. Registre a etapa como pendente quando o recurso exigido estiver indisponível e prossiga com as verificações independentes pela API e pelos arquivos. [Comandos do Codex CLI](https://learn.chatgpt.com/docs/developer-commands?surface=cli)

Inicie cada atividade com `pnpm lab start` e seu número, na raiz original. Anote o `runId` e mantenha o diretório de evidências em `/tmp`. A conferência de pedidos usa a URL local anunciada, o ID do pedido e a linha desse mesmo ID no log ou banco. Use `Ctrl+C` para encerrar o serviço quando terminar e `resume` com o mesmo ID para recarregar código depois de uma alteração. O comando `start` sempre cria outra cópia.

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

**Apresentação** · Hierarquia de ingestão e regras do projeto, slides 4 e 6.

Na raiz da cópia, o `AGENTS.md` dá os comandos gerais e delimita os dados fictícios. Em `apps/api`, `AGENTS.md` especifica o envelope da API e a prova direta por HTTP. Inicie as duas sessões dentro do clone para conferir o carregamento por diretório. A regra de conhecimento do formato deve aparecer no diagnóstico da sessão iniciada em `apps/api`.

`POST /api/orders` com `{"items":[]}` produz 400. O checkpoint envia `{"code":"ITEMS_REQUIRED","message":"Selecione ao menos um item."}`. Restaure `sendError` em `apps/api/src/server.ts` para usar `{ error: { code, message } }`. Aplique ao ponto de serialização compartilhado e confirme que o status permanece 400. A contagem de `orders` deve permanecer igual após a tentativa inválida.

Se as duas sessões reportarem o mesmo escopo, peça o diretório inicial de cada uma, confira `git rev-parse --show-toplevel` e compare os dois `AGENTS.md`. Avalie separadamente o que a sessão relatou e o contrato restaurado. [Descoberta de instruções](https://learn.chatgpt.com/docs/agent-configuration/agents-md)

## 03. Demonstração de contexto · 15 min

**Apresentação** · Contexto longo e posição da informação, slide 5.

As quatro respostas devem ser avaliadas contra a mesma ficha. Dê um ponto para cada campo correto, aceitando variação de pontuação e grafia dos horários que preserve os valores.

| Campo | Resposta |
| --- | --- |
| Decisão | `EXP-67` |
| Janela | 14h20 às 14h50 |
| Código | `LTS-RIO-761` |
| Condição | Lacre lilás intacto |

Os três prompts longos contêm os mesmos registros e devem ter o mesmo tamanho em bytes. O curto mantém instrução, decisão e pergunta. Se as respostas forem idênticas, a observação válida é que as quatro execuções acertaram. Se houver variação, localize o campo divergente, preserve os prompts e discuta repetição com idêntica configuração antes de generalizar. Bytes são uma métrica do arquivo usado pelo exercício.

## 04. MCP e sandbox · 25 min

**Apresentação** · Integração, filesystem e sandbox, slide 7.

O servidor `scripts/support-mcp.mjs` expõe `search_tickets` e `get_ticket` por STDIO. A busca por `LAB-104` leva ao ticket com o pedido `00000000-0000-4000-8000-000000000104`. No primeiro início, o pedido é inserido e emitido como `order.seeded`. Em retomadas, consulte a mesma linha no log inicial.

`GET /api/orders/00000000-0000-4000-8000-000000000104` devolve subtotal `12000`, desconto `3000`, frete `1000` e total `10000`. `lab_db` com o mesmo ID retorna a linha persistida com esses valores. O pedido teve R$ 90,00 de subtotal após desconto, por isso foi cobrado R$ 10,00 de frete.

Confira o resultado de ferramenta do Codex, o erro de permissão no comando de teste e a ausência de `sandbox-probe.txt`. Uma tarefa de escopo de leitura pode usar as duas ferramentas do MCP, que expõem consultas do suporte, enquanto o sandbox de leitura restringe o comando local. Se o CLI bloquear a inicialização do servidor ou a execução do comando antes da tentativa, registre o erro específico e a etapa pendente. [MCP](https://learn.chatgpt.com/docs/extend/mcp?surface=cli) · [Sandbox](https://learn.chatgpt.com/docs/sandboxing)

## 05. Validação de quantidade e hook · 30 min

**Apresentação** · Regras no código, testes e hooks, slide 8.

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

**Apresentação** · Goal, Action, Check e Adjust e limites de repetição, slides 9–10.

Na primeira rodada, `GET /api/health` e `POST /api/orders` retornam 503 com `CHECKOUT_UNAVAILABLE`. A interface mantém acesso ao catálogo. O registro deve conter objetivo de criar pedido, tentativa no navegador, duas sondagens de health e a parada por serviço indisponível. Um novo POST poderia criar outro pedido se uma tentativa tivesse se completado sem resposta, por isso o roteiro limita a repetição ao health.

Após autorizar a recuperação, restaure `const checkoutAvailable = true` em `apps/api/src/server.ts`. Pare e retome o mesmo ID. Use a nova URL. O health retorna 200 e o pedido com Kit Clássico chega a `totalCents: 10000`, com ID persistido. Peça ao aluno que aponte o resultado que muda a decisão entre parar e prosseguir.

## 07. Especificação antes do código · 30 min

**Apresentação** · Especificação dirigida por critérios de aceite, slide 14.

A spec deve dizer que o catálogo fornece os preços, o subtotal usa preço unitário multiplicado pela quantidade e os valores ficam em centavos. O backend normaliza espaços e caixa no cupom. Valor ausente ou vazio após normalização equivale a nenhum cupom. `TREINO30` desconta `min(3000, subtotalCents)` e o frete se baseia em `subtotalCents - discountCents`. Confira o erro `COUPON_INVALID` para códigos desconhecidos.

| Entrada | Subtotal | Desconto | Frete | Total | Aceite |
| --- | ---: | ---: | ---: | ---: | --- |
| Kit Clássico, sem cupom | 10000 | 0 | 0 | 10000 | HTTP 201 |
| Kit Completo, `TREINO30` | 12000 | 3000 | 1000 | 10000 | HTTP 201 |
| Kit Completo, `INVALIDO` | — | — | — | — | HTTP 400, contagem preservada |
| Produto sintético de 2500, `TREINO30` | 2500 | 2500 | 1000 | 1000 | Critério para `calculateOrder` |

Um critério completo para o cenário sintético explicita a entrada que permite o desconto limitado. Para avaliar a sequência, confira se o aluno escreveu os critérios antes de executar o fluxo e associou cada resultado do checkout à linha correspondente da spec.

## 08. Manager e subagentes · 35 min

**Apresentação** · Grafo e coordenação de subagentes, slides 12–13 e 15.

O agente da interface deve apontar o corpo de `POST /api/orders` em `apps/web/src/App.tsx`, que omite `couponCode`. No navegador, Kit Completo digitado com `TREINO30` fecha com desconto zero, frete zero e total `12000`. O agente de cálculo deve apontar `packages/checkout/src/order.ts`, onde o frete usa `subtotalCents` em vez de `discountedSubtotal`. O POST direto com cupom fecha com desconto `3000`, frete zero e total `9000`.

Restaure o envio do cupom quando preenchido e a comparação do subtotal líquido no cálculo. Na integração, o navegador e o curl devem produzir `3000`, `1000` e `10000`. Rode `pnpm test`. A revisão independente deve citar as duas mudanças, os dois novos resultados e qualquer efeito que precise de confirmação visual. Aprove quando o manager distinguir as duas causas, apresentar as entregas dos filhos e validar o fluxo combinado.

Discuta as dependências do grafo. As duas investigações podem começar com as mesmas entradas e evidências. A integração precisa das duas conclusões, e a revisão precisa do diff integrado e dos resultados. Use `/subagents` para conferir que a delegação aconteceu na sessão. [Subagentes](https://learn.chatgpt.com/docs/agent-configuration/subagents)

## 09. Skill de validação · 30 min

**Apresentação** · Fluxos repetitivos em skills, slides 6 e 16.

Confira a descoberta da skill instalada em `.agents/skills/checkout-proof/SKILL.md` e a invocação explícita nas duas sessões. O artefato tem `name` e `description` no frontmatter. Na primeira execução, faça o aluno identificar o que precisou repetir ou explicar. Um ajuste válido já observável seria incluir no relatório o status HTTP e o ID em cada linha de API, com arquivo da resposta ao lado.

Cada tabela final deve ter status de `pnpm test`, health, dois POSTs e respectivas consultas por ID. Kit Clássico sem cupom retorna `0/0/10000` e Kit Completo com `TREINO30` retorna `3000/1000/10000` em desconto, frete e total. Os IDs mudam nas sessões, os valores coincidem. Avalie se o passo que motivou a mudança aparece claramente na segunda tabela. [Criação de skills](https://learn.chatgpt.com/docs/build-skills)

## 10. Goal com pausa e retomada · 45 min

**Apresentação** · Objetivo mensurável, checkpoint em disco e validação, slide 11.

O estado inicial esconde o campo na interface e rejeita cupom não vazio na função de cálculo. Um pedido sem cupom confere o fluxo existente. O aluno deve registrar seu ID antes da pausa. O `CHECKPOINT.md` inicial pode ter esta estrutura.

| Campo | Conteúdo esperado antes da pausa |
| --- | --- |
| Execução | `runId` completo impresso pelo runner |
| Estado | Campo de cupom ausente e HTTP 400 `COUPON_UNAVAILABLE` ao enviar `TREINO30` |
| Próxima ação | Restaurar a entrada na interface e a regra no cálculo |
| Aceite | 12000 − 3000 + 1000 = 10000, inválido rejeitado e sem cupom preservado |
| Evidência pendente | Navegador, API, persistência e comandos de validação |

Confirme `/goal pause`, a conservação de `CHECKPOINT.md` e do pedido após `pnpm lab resume` e `/goal resume` na mesma sessão. A solução restaura o campo e seu envio no `App.tsx`, valida `TREINO30` em `calculateOrder` e aplica `Math.min(3000, subtotalCents)`. O cálculo de frete deve continuar sobre o subtotal líquido. O código desconhecido volta a `COUPON_INVALID` com HTTP 400.

Após a implementação, verifique o pedido de R$ 100,00 com desconto e frete do cenário completo, o teste de regressão da aplicação do cupom, `pnpm test`, `pnpm typecheck` e `pnpm build`. O checkpoint final precisa conter as evidências e refletir o estado real do objetivo. [Goal mode](https://learn.chatgpt.com/docs/long-running-work)

## 11. Revisão de diff com evidência · 20 min

**Apresentação** · Responsabilidade humana na revisão, slide 17.

Achado esperado no diff de `packages/checkout/src/order.ts`. Priorize como erro funcional da cobrança. A condição de frete trocou `discountedSubtotal >= 10000` por `subtotalCents >= 10000`. Um Kit Completo de `12000` com `TREINO30` tem subtotal líquido `9000`. O comportamento correto soma `1000` de frete e totaliza `10000`. A proposta retorna frete `0` e total `9000`. Kit Clássico sem cupom continua retornando frete `0` e total `10000`, o que explica por que só testar sem cupom deixaria a mudança passar.

O comentário de revisão deve apontar a linha do diff, a entrada que reproduz, os valores observados e o esperado. O teste proposto deve exercer desconto que mude o lado do limite e verificar `shippingCents` e `totalCents`. Aceite o exercício se o aluno justificar o pedido de alteração com esse cenário, mesmo quando o agente inicialmente encontrar outro ponto. [Revisão de código](https://learn.chatgpt.com/docs/code-review?surface=cli)
