# 06. Loop com regra de parada

**Tempo sugerido:** 30 min.

## Problema

O checkout abre, mas a conclusão do pedido falha. A primeira rodada de diagnóstico tem um limite de duas verificações de saúde do serviço e deve terminar explicitamente bloqueada se o serviço continuar indisponível. A recuperação pertence a uma segunda rodada autorizada.

## Técnica a utilizar

Loop de objetivo, ação, verificação e ajuste com regra de parada. A atividade diferencia indisponibilidade respondida pelo serviço de falha de conexão e separa diagnóstico limitado de recuperação autorizada.

## Resultado esperado

A primeira rodada registra a evidência e a parada no limite definido. A segunda termina com health HTTP 200 e um Kit Clássico sem cupom confirmado, com total de 10000 centavos e o mesmo ID persistido e consultável na API e no SQLite.

O [LAB.HOWTO.md](LAB.HOWTO.md) reúne o passo a passo e os comandos de apoio.
