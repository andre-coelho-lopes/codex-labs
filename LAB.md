# 09. Skill de validação

**Tempo sugerido:** 30 min.

## Problema

A verificação manual do checkout depende de repetir orientações e pode produzir relatórios inconsistentes. É necessário tornar essa validação reproduzível com a skill checkout-proof disponível no projeto e melhorar uma instrução ou campo de relatório que se revele ambíguo.

## Técnica a utilizar

Uso e evolução de uma skill a partir de evidências. A atividade compara duas coletas independentes e dois relatórios produzidos em sessões novas, com uma melhoria pequena na skill entre eles.

## Resultado esperado

Os relatórios registram testes, health, dois POSTs com HTTP 201 e os respectivos GETs com HTTP 200, além de valores esperados e observados. Cada POST e GET se refere ao mesmo ID, e as duas coletas produzem quatro IDs distintos. A entrega mostra a alteração na skill e seu efeito na clareza ou repetibilidade da validação.

O [LAB.HOWTO.md](LAB.HOWTO.md) reúne o passo a passo e os comandos de apoio.
