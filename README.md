# Codex Labs

Dez laboratórios e uma demonstração de engenharia com agentes. A turma usa o mesmo checkout local para escrever critérios de aceite, configurar o Codex, investigar falhas, validar mudanças e revisar diffs.

## Início rápido

Tenha acesso ao repositório privado e use Node.js 24, pnpm 11.25 ou superior da série 11, Git, `curl`, um navegador e um terminal Bash ou Zsh em Linux, macOS ou WSL. Para executar os prompts, tenha o Codex CLI instalado e autenticado. A instalação das dependências requer acesso ao registro npm. Confira o [checklist de preparo](docs/checklist.md) antes da aula.

```bash
git clone https://github.com/comdado/codex-labs.git
cd codex-labs
pnpm run setup
pnpm dev
```

Abra a URL `url` que aparecer no terminal. Experimente o Kit Clássico sem cupom e o Kit Completo com `TREINO30`. Encerre o serviço com `Ctrl+C`.

## Primeiro laboratório

1. No **terminal 1**, fique na pasta `codex-labs` que você clonou. Se `pnpm dev` ainda estiver rodando, pressione `Ctrl+C`. Inicie o laboratório e mantenha esse terminal aberto.

   ```bash
   pnpm lab start 01
   ```

2. Procure no terminal 1 a linha que começa com `{"event":"runner.ready"`. A linha abaixo é um exemplo. Use os valores do seu terminal nos próximos passos.

   ```json
   {"event":"runner.ready","runId":"01-12345678-1234-4123-8123-123456789abc","checkpointId":"01","label":"Limiar do frete","directory":"/home/aluno/codex-labs/.labs/runs/01-12345678-1234-4123-8123-123456789abc","database":"/home/aluno/codex-labs/.labs/runs/01-12345678-1234-4123-8123-123456789abc/.labs/checkout.sqlite","url":"http://127.0.0.1:44407","apiUrl":"http://127.0.0.1:44097"}
   ```

   Copie o endereço que aparece em `url`, sem as aspas, e cole na barra do navegador. `directory` é a pasta da cópia em que você vai trabalhar, `runId` é o ID que permite retomar essa cópia, `apiUrl` é o endereço para chamadas à API e `database` é o caminho do arquivo SQLite.

3. Deixe o **terminal 2** para as verificações, seguindo a [preparação do aluno](docs/aluno.md#preparação-comum). No **terminal 3**, cole o bloco abaixo. Quando ele pedir `directory`, cole apenas o caminho da sua execução, sem as aspas do JSON, e pressione Enter.

   ```bash
   printf 'Cole o caminho de directory e pressione Enter: '
   IFS= read -r LAB_COPY && [ -n "$LAB_COPY" ] && \
     cd -- "$LAB_COPY" && codex --sandbox workspace-write
   ```

4. Para recarregar o código sem perder a execução, pressione `Ctrl+C` no terminal 1. Na mesma pasta `codex-labs`, cole o bloco abaixo e, quando for pedido, cole apenas o valor de `runId` da sua execução.

   ```bash
   printf 'Cole o runId da sua execução e pressione Enter: '
   IFS= read -r LAB_RUN_ID && [ -n "$LAB_RUN_ID" ] && \
     pnpm lab resume "$LAB_RUN_ID"
   ```

5. Na nova linha `runner.ready`, confira se `runId`, `directory` e `database` continuam iguais. Abra a `url` dessa linha no navegador e use a `apiUrl` dela nas próximas verificações.

## Material da aula

- [Guia do aluno](docs/aluno.md) com preparação, prompts, exercícios e critérios de aceite.
- [Guia do instrutor](docs/instrutor.md) com a sequência, gabaritos e formas de avaliar as evidências.
- [Checklist de preparo e triagem](docs/checklist.md).
- [Apresentação Engenharia com Agentes](https://docs.google.com/presentation/d/1nf5k-P-q9xaWqAPpITQBeQmw8VfdQ2t8TVl_fT9kwkY).

```bash
pnpm test
pnpm typecheck
pnpm build
```
