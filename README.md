# Codex Labs

Dez laboratórios e uma demonstração de engenharia com agentes. A turma usa o mesmo checkout local para escrever critérios de aceite, configurar o Codex, investigar falhas, validar mudanças e revisar diffs.

## Início rápido

Tenha acesso ao repositório e use Node.js 24, pnpm 11.25 ou superior da série 11, Git, `curl`, um navegador e um terminal Bash ou Zsh em Linux, macOS ou WSL. Para executar os prompts, tenha o Codex CLI instalado e autenticado. A instalação das dependências requer acesso ao registro npm. Os pedidos e tickets do exercício são fictícios e rodam localmente.

```bash
git clone https://github.com/comdado/codex-labs.git
cd codex-labs
pnpm run setup
pnpm dev
```

Abra a URL `url` que aparecer no terminal. Experimente o Kit Clássico sem cupom e o Kit Completo com `TREINO30`. Encerre o serviço com `Ctrl+C`.

Na raiz do repositório, inicie o primeiro laboratório.

```bash
pnpm lab start 01
```

O comando imprime a URL, o ID da execução, o caminho da cópia e o do banco SQLite. Abra o Codex na cópia indicada. Cada `start` cria uma execução. Após encerrar o serviço, use `pnpm lab resume` seguido do ID para continuar na mesma cópia com os dados persistidos. Confira as URLs impressas na retomada.

## Material da aula

- [Guia do aluno](docs/aluno.md) com preparação, prompts, exercícios e critérios de aceite.
- [Guia do instrutor](docs/instrutor.md) com a sequência, gabaritos e formas de avaliar as evidências.
- [Apresentação Engenharia com Agentes](https://docs.google.com/presentation/d/1nf5k-P-q9xaWqAPpITQBeQmw8VfdQ2t8TVl_fT9kwkY).

```bash
pnpm test
pnpm typecheck
pnpm build
```
