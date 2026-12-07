# 05. Validação de quantidade e hook

**Tempo sugerido:** 30 min.

## Problema

A API aceita pedidos com quantidades inválidas, incluindo zero e valores fracionários. A quantidade válida é um número inteiro de 1 a 99. As entradas inválidas precisam ser rejeitadas antes de qualquer persistência, mantendo o contrato de erro da API.

## Técnica a utilizar

Validação na fronteira HTTP, teste de regressão e hook de verificação no Codex. A atividade conecta a regra de quantidade a uma checagem executável e observa o retorno do hook quando a checagem falha ou passa.

## Resultado esperado

Quantidades 0 e 0.5 recebem HTTP 400 com QUANTITY_INVALID sem novos pedidos; quantidade 2 continua válida com HTTP 201. A entrega inclui as respostas anteriores e posteriores, as contagens do banco, o controle válido, o teste focado aprovado e as saídas do hook nos estados de falha e sucesso.

O [LAB.HOWTO.md](LAB.HOWTO.md) reúne o passo a passo e os comandos de apoio.
