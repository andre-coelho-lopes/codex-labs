# Como fazer — 08. Manager e duas entregas em paralelo

Este roteiro apoia a execução do [problema e da técnica definidos no LAB.md](LAB.md).

## Preparação

Use a branch `lab/08` e a [preparação comum](docs/aluno.md#preparação-comum). Ela define os terminais, a pasta de evidências e as funções de consulta usadas abaixo. Nos exemplos de troca de branch da preparação, use a branch desta atividade.

## Passo a passo

1. Comece em `lab/08` com um clone novo para provar o histórico vazio. Use dois responsáveis, Web e API. Podem ser dois subagentes na mesma sessão, cada qual com seus arquivos, ou dois desenvolvedores em clones distintos. Combine como unir os patches antes de editar.
2. Peça as duas entregas com fronteiras claras.

```text
Web. Adicione busca por nome no catálogo, ignorando maiúsculas e minúsculas. Mostre ausência de resultados, restaure o catálogo ao limpar e preserve o carrinho. API. Adicione GET /api/orders com até cinco pedidos recentes, do mais novo ao mais antigo, em {"orders":[...]}. Banco vazio devolve {"orders":[]}. Preserve POST e GET por ID.
```

3. Integre os diffs e reinicie o serviço. Antes de registrar pedidos, confirme HTTP 200 com `{"orders":[]}`. No navegador, busque `KIT CLÁSSICO`, adicione uma unidade, pesquise um nome ausente e limpe a busca. Observe o carrinho durante essas ações. Finalize e copie o ID. Consulte `lab_get /api/orders` e localize o mesmo ID na lista.

   Se os responsáveis estiverem em clones distintos, quem trabalhou na API pode gerar o patch após fazer um commit local dos arquivos da entrega. No clone da Web, o manager revisa o patch recebido, verifica com `git apply --check` e aplica antes de testar a integração.

   ```bash
   git format-patch origin/lab/08 --stdout > "$LAB_EVIDENCE/entrega-api.patch"
   ```

   ```bash
   printf 'Caminho do patch da API revisado: '
   IFS= read -r LAB_PATCH && [ -n "$LAB_PATCH" ] && \
     git apply --check "$LAB_PATCH" && git apply "$LAB_PATCH"
   ```

4. Complete mais cinco pedidos controlados, por POST ou navegador, para verificar o limite de cinco e a ordenação. Confirme o último ID no início da lista, o primeiro fora dela e a consulta por ID ainda disponível. Rode `pnpm test`. Guarde `git diff HEAD` se as alterações estiverem na cópia, ou `git diff origin/lab/08` para incluir commits locais. Peça revisão independente com os patches e as provas.

**Entregue** as duas partes com responsáveis, os diffs, as evidências separadas, o ID correlacionado e o parecer. **Aceite** a regra da busca, carrinho preservado, histórico vazio e limite/ordenação comprovados e o pedido real do navegador localizado na API. [Subagentes no Codex](https://learn.chatgpt.com/docs/agent-configuration/subagents)
