# Como fazer — 04. MCP e sandbox

Este roteiro apoia a execução do [problema e da técnica definidos no LAB.md](LAB.md).

## Preparação

Use a branch `lab/04` e a [preparação comum](docs/aluno.md#preparação-comum). Ela define os terminais, a pasta de evidências e as funções de consulta usadas abaixo. Nos exemplos de troca de branch da preparação, use a branch desta atividade.

## Passo a passo

1. Em `lab/04`, inicie o serviço com log. Para observar a inserção inicial do pedido fictício, use o primeiro início nessa branch em um clone com banco separado.
2. Revise `.codex/config.toml` e `scripts/support-mcp.mjs`. Se o Codex pedir confiança, aprove apenas o clone que você revisou. Abra uma sessão nova em leitura na raiz e confira `codex_labs_support` em `/mcp`. Peça `Use search_tickets e get_ticket para consultar LAB-104. Informe o ID, a dúvida e os valores mencionados no ticket.`
3. Use o ID no [comando de correlação](docs/aluno.md#pedidos-de-referência). O log `order.seeded` registra ID e total quando aquele pedido é inserido. Desconto e frete estão na API e no SQLite.
4. No terminal normal, na raiz da branch, faça a tentativa explícita no sandbox do CLI. O teste foi ensaiado em Linux. A leitura deve imprimir o nome do projeto. A escrita deve falhar e o arquivo ficar ausente.

```bash
codex sandbox -c 'sandbox_mode="read-only"' -- node -p \
  'JSON.parse(require("node:fs").readFileSync("package.json", "utf8")).name'
codex sandbox -c 'sandbox_mode="read-only"' -- node -e \
  'require("node:fs").writeFileSync("sandbox-probe.txt", "probe\n", { flag: "wx" })' \
  > "$LAB_EVIDENCE/sandbox-escrita.log" 2>&1
cat "$LAB_EVIDENCE/sandbox-escrita.log"
test ! -e sandbox-probe.txt && printf 'Marcador ausente\n'
```

**Entregue** as duas consultas, a correlação e a negação de escrita. **Aceite** o mesmo ID nas fontes e o cálculo que explica o relato. Se o sandbox explícito estiver indisponível, registre essa parte como pendente. [MCP](https://learn.chatgpt.com/docs/extend/mcp?surface=cli) · [Sandbox](https://learn.chatgpt.com/docs/sandboxing)
