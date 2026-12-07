# Checklist da aula

## Antes

- Confirme acesso ao repositório privado, ao npm e ao Codex autenticado. Confira `node -v`, `pnpm -v`, `codex --version` e `codex login status`.
- Na raiz do clone revisado, rode `pnpm run setup`, `pnpm test` e `pnpm dev`. Espere nove testes aprovados. Abra a `url` do `runner.ready`, finalize o Kit Clássico sem cupom e confira frete zero e total de R$ 100,00. Encerre com `Ctrl+C`.
- Prepare três terminais para servidor, verificações locais e Codex. Confira a cota em `/status` antes das atividades com várias sessões. [Preparação do aluno](aluno.md#preparação-comum)

## Durante

| Se acontecer | Faça |
| --- | --- |
| A TUI pedir confiança | Confirme a raiz do clone revisado. No 05, abra `/hooks` e confira o comando e o script da cópia antes de aprovar aquele hook. |
| O checkout deixar de responder após `resume` | Cole o novo `runner.ready` no terminal 2. Abra a nova `url` e repasse a nova `apiUrl` ao Codex. |
| Teste ou `curl` der `EPERM` no sandbox do agente | Execute no terminal 2. Leve ao Codex o status e a saída observados. |
| Um teste estiver ignorado na cópia | Confira o motivo da materialização do checkpoint 01, que roda na raiz. Espere oito aprovados e um ignorado após a correção. |
| Política, cota ou versão impedir um passo | Marque a etapa pendente e use a evidência do instrutor para a discussão. Faça as verificações locais disponíveis. |

Ao encerrar, desative o hook do 05, feche as sessões de aula e pare os serviços iniciados. Guarde as evidências em `/tmp`. [Guia do instrutor](instrutor.md)
