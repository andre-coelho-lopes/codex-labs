# 03. Demonstração de contexto

**Tempo sugerido:** 15 min.

## Problema

Uma decisão operacional está misturada a registros de um dossiê. É necessário avaliar se a posição da informação relevante e o volume de contexto alteram a resposta do agente, sem presumir que um contexto longo produzirá erros.

## Técnica a utilizar

Experimento controlado de contexto: comparação da mesma decisão no começo, no meio e no fim do dossiê, além de uma versão contendo apenas o contexto pertinente. As sessões devem ser independentes e usar o mesmo modelo.

## Resultado esperado

Uma comparação das quatro respostas com posição, tamanho em bytes, acertos nos quatro campos e divergências em relação à decisão de referência. Um empate é um resultado válido, e as conclusões devem se limitar às execuções observadas.

O [LAB.HOWTO.md](LAB.HOWTO.md) reúne o passo a passo e os comandos de apoio.
