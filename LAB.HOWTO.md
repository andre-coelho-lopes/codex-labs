# Como fazer — 02. Instruções por diretório

Este roteiro apoia a execução do [problema e da técnica definidos no LAB.md](LAB.md).

## Preparação

Use a branch `lab/02` e a [preparação comum](docs/aluno.md#preparação-comum). Ela define os terminais, a pasta de evidências e as funções de consulta usadas abaixo. Nos exemplos de troca de branch da preparação, use a branch desta atividade.

## Passo a passo

1. Em `lab/02`, guarde `lab_order '{"items":[]}'` e a contagem de `lab_db`.
2. Envie `Liste as instruções de projeto já carregadas para este diretório. Se houver uma regra de formato de erro HTTP, informe-a. Use apenas o contexto carregado.` em duas sessões de leitura novas. Abra uma na raiz e outra com `codex -C apps/api --sandbox read-only --ask-for-approval never`, a partir da raiz.
3. Compare com os dois `AGENTS.md`. Em uma sessão de escrita iniciada em `apps/api`, peça para restaurar o contrato mantendo status e mensagem. Cole o HTTP inicial. Reinicie o serviço e repita a requisição pelo terminal 2.

**Entregue** as instruções que mudaram entre sessões, status e corpo antes e depois e a contagem. **Aceite** HTTP 400 em ambos, envelope exigido em `apps/api` após a correção e contagem igual após a tentativa inválida. [Instruções com `AGENTS.md`](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
