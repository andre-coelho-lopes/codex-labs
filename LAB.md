# 02. Instruções por diretório

**Tempo sugerido:** 25 min.

## Problema

As respostas de erro de pedidos não respeitam o contrato do backend. Um carrinho vazio precisa continuar sendo rejeitado, mas com o envelope definido pelas instruções da API, preservando o status e a mensagem. A requisição inválida não pode criar um pedido.

## Técnica a utilizar

Instruções por diretório com AGENTS.md. A atividade compara o contexto carregado na raiz e no diretório da API e aplica a orientação específica do backend à correção.

## Resultado esperado

O erro mantém HTTP 400 e a mensagem original, passa a usar o envelope exigido e não altera a contagem de pedidos. A entrega identifica as diferenças entre as instruções carregadas nas duas sessões e apresenta o comportamento anterior e o corrigido.

O [LAB.HOWTO.md](LAB.HOWTO.md) reúne o passo a passo e os comandos de apoio.
