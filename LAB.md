# 06. Loop com regra de parada

**30 min.** O checkout abre, mas há um problema ao concluir o pedido. Registre uma tentativa no navegador e, no máximo, duas verificações de `/api/health`. Distinga resposta HTTP do serviço de falha de conexão. Encerre a rodada bloqueada ao atingir o limite sem saúde.

Autorize uma segunda rodada para recuperar o serviço. Reinicie e verifique health HTTP 200 e um Kit Clássico sem cupom confirmado com ID persistido. Entregue o registro da parada, da recuperação e do pedido.
