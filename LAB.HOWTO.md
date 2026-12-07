# Como fazer — 07. A mesma funcionalidade, dois fluxos

Este roteiro apoia a execução do [problema e da técnica definidos no LAB.md](LAB.md). Reserve 60 minutos com os ambientes preparados. Duas duplas podem trabalhar simultaneamente, uma por fluxo; individualmente, use sessões independentes e registre o efeito de já conhecer a tarefa na segunda tentativa.

## Preparação antes da atividade

### 1. Prepare dois clones da mesma branch

Em uma pasta que possa conter os dois clones, execute:

```bash
git clone --branch lab/07 https://github.com/comdado/codex-labs.git codex-labs-07-direto
git clone --branch lab/07 https://github.com/comdado/codex-labs.git codex-labs-07-sdd
```

Em cada pasta, siga a [preparação comum](docs/aluno.md#preparação-comum), rode `pnpm run setup` e inicie `pnpm dev` no terminal 1. Use um terminal 2 de verificação e uma pasta de evidências por clone. Registre as URLs separadamente: cada clone tem seu próprio banco e seus próprios IDs. O terminal 3 receberá a sessão do Codex.

### 2. Instale o GitHub Spec Kit

Faça esta preparação no terminal comum. O Spec Kit requer Python 3.11 ou superior e `uv`. Se necessário, siga a [instalação oficial do uv](https://docs.astral.sh/uv/getting-started/installation/); depois abra um terminal novo.

```bash
python3 --version
uv --version
uv tool install specify-cli --from git+https://github.com/github/spec-kit.git@v1.4.8
specify version
```

Use a versão `1.4.8`, ensaiada neste roteiro. Se `specify` não for encontrado depois da instalação, execute `uv tool update-shell`, abra outro terminal e repita `specify version`. Se houver outra versão instalada, use um ambiente de aula separado ou atualize-a conscientemente; confira a versão antes de continuar. [Instalação oficial do Spec Kit](https://github.github.io/spec-kit/installation.html)

Na raiz do clone **codex-labs-07-sdd recém-criado**, confira a branch e se há mudanças. Com a cópia ainda sem trabalho seu, inicialize:

```bash
git branch --show-current
git status --short
specify init --here --force --non-interactive --integration codex --integration-options='--events false' --script sh
git status --short
```

O primeiro comando deve mostrar `lab/07`. Antes do `init`, a saída de `git status --short` deve estar vazia. `--force` permite mesclar os templates em uma pasta não vazia e pode sobrescrever arquivos do Spec Kit; por isso este passo é para o clone novo. A instalação cria `.specify/` e as skills em `.agents/skills/speckit-*/SKILL.md`, preservando o código inicial da aplicação.

Neste exercício, `--events false` deixa os hooks automáticos do Spec Kit desativados. As skills serão chamadas explicitamente. A versão indicada não instala a extensão Git por padrão: continue em `lab/07`, sem criar outra branch. Os comandos usam Bash/Zsh no Linux, macOS ou WSL. [Integração com Codex](https://github.github.io/spec-kit/integrations/codex.html) · [Uso em projetos existentes](https://github.github.io/spec-kit/how-to/existing-projects.html)

### 3. Registre a situação anterior nos dois clones

No terminal 2 de **cada clone**, use as funções da preparação comum. Crie o pedido antes de implementar e guarde seu ID, o GET e o 404:

```bash
lab_order '{"items":[{"productId":"kit-classico","quantity":2},{"productId":"kit-plus","quantity":3}]}' \
  | tee "$LAB_EVIDENCE/criacao-antes.txt"
printf 'ID retornado neste clone: '
IFS= read -r LAB_ORDER_ID
lab_get "/api/orders/$LAB_ORDER_ID" | tee "$LAB_EVIDENCE/get-antes.txt"
lab_get /api/orders/pedido-inexistente | tee "$LAB_EVIDENCE/inexistente-antes.txt"
```

Confirme POST `201`, GET `200` sem `itemCount` e GET do ID inexistente `404`. Preserve o banco e mantenha esse terminal aberto para reutilizar `LAB_ORDER_ID`.

## Passo a passo da comparação

### 4. Use o mesmo pedido nos dois fluxos

Abra uma sessão nova de `codex` na raiz de cada clone, depois da instalação. Use o mesmo modelo e esforço. Mantenha RTK, Ponytail e outras ferramentas na mesma condição, se estiverem ativos. A diferença intencional é o uso de planejamento prévio e Spec Kit no fluxo SDD.

Este é o enunciado comum:

> Adicione `itemCount` ao JSON de `GET /api/orders/:id` com a soma das quantidades do pedido, inclusive para pedidos criados antes da alteração. Um pedido com quantidades 2 e 3 deve retornar 5. Preserve os campos existentes do GET, o status e o corpo do 404 para ID inexistente e o contrato de `POST /api/orders`, sem acrescentar `itemCount` ao POST.

Forneça também as provas anteriores do respectivo clone. Meça do primeiro envio do enunciado ao aceite HTTP. Registre a instalação separadamente; investigação, conversa, revisão de documentos e implementação entram no tempo da atividade.

### 5. Fluxo de conversa direta

No clone `codex-labs-07-direto`, envie o enunciado e peça a implementação e a verificação. Converse, esclareça dúvidas e corrija o que for necessário. Neste braço da comparação, não solicite os documentos do Spec Kit nem uma etapa formal de Plan Mode. Ao terminar, siga para a verificação comum do passo 8.

### 6. Fluxo SDD: investigue primeiro no Plan Mode

No clone `codex-labs-07-sdd`, com o Codex ocioso, envie `/plan`. Confira a indicação **Plan mode** na interface. Em seguida, envie o enunciado comum acompanhado desta orientação:

> Investigue o fluxo de consulta e os consumidores existentes. Identifique ambiguidades, arquivos envolvidos, riscos de compatibilidade e como provar o aceite com o pedido já persistido. Apresente o plano na conversa, sem implementar nem alterar arquivos. Trabalhe na branch atual, sem criar branches ou worktrees.

Leia o plano e responda às dúvidas. Confira se ele cobre a soma de quantidades, o pedido anterior, a preservação do POST e o 404. Ainda não há autorização para modificar a aplicação. O resultado desta etapa é um plano discutido na conversa; não presuma que o Codex criou `plan.md`.

Ao aparecer **Implement this plan?**, escolha **No, stay in Plan mode** ou feche o menu com `Esc`: a próxima etapa ainda é documentar a especificação. Com a sessão ociosa, use `Shift+Tab` para voltar ao modo normal e confira que **Plan mode** desapareceu. Depois disso, execute as skills do próximo passo. O modo de planejamento não substitui as permissões do sandbox. [Plan Mode no Codex CLI](https://learn.chatgpt.com/docs/developer-commands#switch-to-plan-mode-with-plan)

### 7. Fluxo SDD: especifique, planeje, implemente e confira

Os comandos abaixo são mensagens **na conversa do Codex**, um por vez. Não cole os comandos com `$speckit-` no terminal do sistema. Aguarde a conclusão e revise os arquivos gerados antes de seguir.

1. **Princípios do projeto.** Execute uma vez neste clone:

   ```text
   $speckit-constitution Registre os princípios já existentes em AGENTS.md: preservar contratos e dados, limitar a mudança ao pedido, usar evidência HTTP real e testes de regressão. Mantenha a stack existente e escreva a documentação em pt-BR. Não implemente código nem crie branches ou worktrees.
   ```

   Confira `.specify/memory/constitution.md`. A constituição orienta as funcionalidades do projeto; não é a especificação de `itemCount`.

2. **Especificação.** Envie `$speckit-specify` seguido do enunciado comum do passo 4. Revise o contrato e os critérios de aceite. Se restarem dúvidas, use `$speckit-clarify` e responda antes de planejar a implementação.
3. **Plano de execução.** Depois de concordar com a especificação, envie:

   ```text
   $speckit-plan Use o código existente em Node.js 24, TypeScript e SQLite. Considere o plano discutido anteriormente, a preservação do POST e do 404 e os pedidos anteriores à mudança. Planeje a prova HTTP com o mesmo ID e a atualização dos testes e consumidores afetados. Não implemente ainda.
   ```

4. **Tarefas.** Execute `$speckit-tasks`. Confira se as tarefas ligam os critérios à implementação e à verificação. Use `$speckit-analyze` para revisar a consistência dos documentos e resolva os achados relevantes antes de implementar. Inspecione também `git status --short` e `git diff`: o Spec Kit pode atualizar instruções do agente, mas a aplicação ainda deve estar no estado inicial.
5. **Implementação.** Após revisar e aprovar a especificação, o plano e as tarefas, envie `$speckit-implement` e autorize a execução do escopo aprovado. Preserve o banco e as provas do passo 3. Se o sandbox impedir a coleta HTTP, faça-a no terminal 2 e forneça a saída real ao Codex.
6. **Conferência com a especificação.** Execute `$speckit-converge`. Ele avalia o código em relação à especificação e pode acrescentar tarefas pendentes. Revise-as, implemente as que estiverem no escopo e repita a prova afetada. O relatório do agente complementa a verificação comum abaixo.

O Spec Kit registra a feature ativa em `.specify/feature.json`. Abra o diretório indicado: nele ficam `spec.md`, `plan.md`, `tasks.md` e os artefatos complementares. O nome da pasta é gerado; não procure esses três arquivos na raiz do repositório. [Fluxo oficial do Spec Kit](https://github.github.io/spec-kit/quickstart.html)

| Recurso | O que você verifica |
| --- | --- |
| `/plan` do Codex | Investigação e decisões discutidas na conversa antes de editar. |
| `$speckit-specify` | O comportamento desejado e os critérios de aceite em `spec.md`. |
| `$speckit-plan` | A estratégia técnica e de verificação em `plan.md`. |
| `$speckit-tasks` | A sequência de trabalho em `tasks.md`. |
| `$speckit-implement` e `$speckit-converge` | Execução e conferência do trabalho em relação aos documentos. |

### 8. Use o mesmo aceite nos dois fluxos

Reinicie o servidor de cada clone na mesma pasta e rode `lab_url` no respectivo terminal 2. Use as URLs anunciadas no reinício. Consulte o **mesmo pedido anterior**:

```bash
lab_get "/api/orders/$LAB_ORDER_ID" | tee "$LAB_EVIDENCE/get-depois.txt"
lab_get /api/orders/pedido-inexistente | tee "$LAB_EVIDENCE/inexistente-depois.txt"
lab_order '{"items":[{"productId":"kit-classico","quantity":1}]}' \
  | tee "$LAB_EVIDENCE/criacao-depois.txt"
printf 'ID do novo pedido neste clone: '
IFS= read -r LAB_NEW_ORDER_ID
lab_get "/api/orders/$LAB_NEW_ORDER_ID" | tee "$LAB_EVIDENCE/get-novo.txt"
```

| Caso | Resultado esperado em ambos os clones |
| --- | --- |
| GET do pedido criado antes, com quantidades 2 e 3 | `200`, `itemCount: 5` e todos os demais campos iguais ao GET anterior. |
| GET de ID inexistente | Mesmo `404`, código e mensagem de antes. |
| POST depois da alteração | `201`, contrato anterior preservado e ausência de `itemCount` no corpo do POST. |
| GET do novo pedido, com quantidade 1 | `200`, `itemCount: 1` e os dados do pedido criado. |

Após a prova HTTP, execute `pnpm test` em ambos os clones. Se uma asserção ainda exigir igualdade completa entre GET e POST, peça ao Codex que revise o consumidor do contrato: a diferença permitida é `itemCount` no GET. Os testes devem conferir a nova informação e continuar protegendo os campos anteriores.

### 9. Compare o que aconteceu

Para cada fluxo, registre tempo até o primeiro aceite, quantidade de correções, cenários comprovados e facilidade de ligar a regra ao código e à evidência. Inclua o tempo do Plan Mode e da revisão dos documentos no fluxo SDD. Se os participantes, o modelo, o esforço ou as ferramentas diferirem, registre isso; uma rodada de aula não demonstra superioridade geral de um método.

**Entregue** as provas HTTP, os resultados dos testes e a comparação. No fluxo SDD, inclua a conversa de planejamento e o diretório da feature com especificação, plano e tarefas revisados. Guarde logs e capturas na pasta de evidências fora do projeto.

## Se algo travar

| Sintoma | O que conferir |
| --- | --- |
| `uv` ou `specify` não encontrado | Conclua a instalação, abra um terminal novo e confira a versão. Para `specify`, use `uv tool update-shell` se o diretório de ferramentas estiver fora do PATH. |
| O instalador pede outra versão do Python | Confira Python 3.11 ou superior e os requisitos da versão `1.4.8` na documentação oficial. |
| `$speckit-...` não aparece no Codex | Confira `.agents/skills/speckit-specify/SKILL.md` no clone SDD e abra uma sessão nova na raiz dele. |
| `/plan` indisponível ou `Shift+Tab` não muda o modo | Aguarde o turno terminar. Confirme que está no Codex CLI e confira `codex --version`; o roteiro foi ensaiado na versão `0.174.0`. |
| A skill fica apenas descrevendo o que faria | Confira se ainda está em Plan Mode. Saia dele antes de pedir a escrita dos documentos. |
| Pedido anterior não encontrado | Confira a URL, a pasta do servidor e o ID daquele clone. Preserve `.data/checkout.sqlite` ao reiniciar. |
| HTTP bloqueado no sandbox | Use o terminal 2 e forneça status e resposta ao Codex, como na preparação comum. |

Ao terminar, feche as sessões e pare os dois servidores com `Ctrl+C` nos terminais que os iniciaram.
