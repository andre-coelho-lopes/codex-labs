# Codex Labs

Dez laboratórios e uma demonstração de engenharia com agentes. Cada atividade começa em uma branch de um checkout local com produtos, pedidos e tickets fictícios.

## Comece pelo laboratório 01

Tenha acesso ao repositório privado e ao npm. Use Node.js 24, pnpm 11.25 ou superior da série 11, Git, `curl`, um navegador e o Codex CLI autenticado. [Checklist de preparo](docs/checklist.md)

1. No **terminal 1**, clone o repositório, prepare as dependências e abra a branch do primeiro exercício.

   ```bash
   git clone https://github.com/comdado/codex-labs.git
   cd codex-labs
   pnpm run setup
   git switch lab/01
   pnpm dev
   ```

2. Copie o endereço depois de `Checkout:` e cole no navegador. A porta pode mudar. No mesmo endereço, `/api/health` responde à verificação da API. Mantenha o servidor rodando.

3. Leia `LAB.md` na raiz da branch para entender o problema, a técnica e o resultado esperado. O `LAB.HOWTO.md` da mesma branch contém o passo a passo e os comandos. Use o **terminal 2** para HTTP e testes e o **terminal 3** para abrir o Codex na mesma pasta.

   ```bash
   codex --sandbox workspace-write
   ```

4. Após alterar a API, pressione `Ctrl+C` no terminal 1 e rode `pnpm dev` novamente na mesma pasta e branch. Use a URL exibida nessa partida. Os pedidos permanecem em `.data/checkout.sqlite`.

Antes de trocar de laboratório, pare o servidor e confira `git status --short`. Preserve suas alterações em um commit local ou mantenha o clone atual e abra outro. No mesmo clone, as branches usam o mesmo banco. Para atividades paralelas ou um banco separado, cada participante pode clonar a branch em outra pasta. [Preparação do aluno](docs/aluno.md#preparação-comum)

## Material da aula

- [Guia do aluno](docs/aluno.md) com a preparação comum e os links para o enunciado e o roteiro de cada atividade.
- [Guia do instrutor](docs/instrutor.md) com gabaritos e roteiro de avaliação.
- [Checklist de preparo e triagem](docs/checklist.md).
- [Apresentação Engenharia com Agentes](https://docs.google.com/presentation/d/1nf5k-P-q9xaWqAPpITQBeQmw8VfdQ2t8TVl_fT9kwkY).
