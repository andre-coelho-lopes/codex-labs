# 01. Prompt com critério de aceite

**Tempo sugerido:** 25 min.

## Problema

O Kit Clássico sem cupom está recebendo cobrança de frete. A regra comercial cobra R$ 10,00 quando o subtotal líquido é menor que R$ 100,00 e concede frete grátis a partir de R$ 100,00 líquidos. O cálculo com cupom deve continuar funcionando.

## Técnica a utilizar

Formulação de prompts com contexto, regra de negócio e critérios de aceite verificáveis. A atividade compara uma investigação a partir de um pedido vago com uma solicitação que explicita o comportamento esperado.

## Resultado esperado

Kit Essencial, Clássico e Plus sem cupom têm fretes de 1000, 0 e 0 centavos e totais de 10999, 10000 e 10001 centavos. A entrega reúne a comparação das duas respostas do Codex, evidências dos três pedidos, pelo menos um ID coincidente na interface, na API e no SQLite e os testes aprovados.

O [LAB.HOWTO.md](LAB.HOWTO.md) reúne o passo a passo e os comandos de apoio.
