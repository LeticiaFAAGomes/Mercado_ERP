export interface Lote {
  id: number
  codigo: string
  quantidade: number
  validade: string
}

export interface Produto {
  id: number
  codigo: string
  nome: string
  categoria: string
  marca: string
  unidade: string
  custo: number
  preco: number
  estoqueMinimo: number
  lotes: Lote[]
}

export interface NovoProduto {
  codigo: string
  nome: string
  categoria: string
  marca: string
  unidade: string
  custo: number
  preco: number
  estoqueMinimo: number
  loteCodigo: string
  quantidadeInicial: number
  validade: string
}

export interface AtualizacaoEstoque {
  produtoId: number
  tipo: 'entrada' | 'ajuste'
  quantidade: number
  loteCodigo: string
  validade: string
  motivo: string
}

export interface PerdaEstoque {
  produtoId: number
  loteId: number
  quantidade: number
  motivo: string
  observacao: string
}
