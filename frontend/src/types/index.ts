export type Pendencia = {
  id: string
  descricao: string
  concluida: boolean
}

export type Servico = {
  id: string
  carro: string
  cliente: string
  tipoServico: string
  valor: number
  quantidadePecas: number
  despesas: number
  observacoes: string
  pendencias: Pendencia[]
  data: Date
}

export type ServicoFormData = {
  carro: string
  cliente: string
  tipoServico: string
  valor: string
  quantidadePecas: string
  despesas: string
  observacoes: string
  data: string
}
