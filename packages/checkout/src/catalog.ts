export type Product = {
  id: string
  name: string
  description: string
  unitPriceCents: number
}

export const catalog: Product[] = [
  { id: "kit-essencial", name: "Kit Essencial", description: "Caderno pontilhado e caneta de gel", unitPriceCents: 9999 },
  { id: "kit-classico", name: "Kit Clássico", description: "Caderno pautado e estojo", unitPriceCents: 10000 },
  { id: "kit-plus", name: "Kit Plus", description: "Planner semanal e marca-texto", unitPriceCents: 10001 },
  { id: "kit-completo", name: "Kit Completo", description: "Planner, caderno e acessórios", unitPriceCents: 12000 },
]
