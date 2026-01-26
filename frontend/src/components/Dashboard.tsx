import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ServicoForm } from "./ServicoForm"
import type { Servico } from "@/types"
import {
  Plus,
  Wrench,
  Calendar,
  DollarSign,
  TrendingUp,
  TrendingDown,
  ArrowUpDown,
  AlertCircle,
  CheckCircle2,
} from "lucide-react"

interface DashboardProps {
  servicos: Servico[]
  onAddServico: (servico: Omit<Servico, "id">) => void
  onEditServico: (id: string, servico: Omit<Servico, "id">) => void
  onDeleteServico: (id: string) => void
}

export function Dashboard({
  servicos,
  onAddServico,
  onEditServico,
  onDeleteServico,
}: DashboardProps) {
  const [formOpen, setFormOpen] = useState(false)
  const [editingServico, setEditingServico] = useState<Servico | undefined>()
  const [viewMode, setViewMode] = useState<"all" | "month">("all")
  const [selectedMonth, setSelectedMonth] = useState(
    new Date().toISOString().slice(0, 7)
  )

  const filteredServicos = useMemo(() => {
    if (viewMode === "month") {
      return servicos.filter(
        (s) => s.data.toISOString().slice(0, 7) === selectedMonth
      )
    }
    return servicos
  }, [servicos, viewMode, selectedMonth])

  const stats = useMemo(() => {
    const servicosToCalculate =
      viewMode === "month" ? filteredServicos : servicos
    const total = servicosToCalculate.reduce((sum, s) => sum + s.valor, 0)
    const totalDespesas = servicosToCalculate.reduce(
      (sum, s) => sum + (s.despesas || 0),
      0
    )
    const lucro = total - totalDespesas
    const media = servicosToCalculate.length
      ? total / servicosToCalculate.length
      : 0
    return {
      total,
      totalDespesas,
      lucro,
      quantidade: servicosToCalculate.length,
      media,
    }
  }, [filteredServicos, servicos, viewMode])

  const handleEdit = (servico: Servico) => {
    setEditingServico(servico)
    setFormOpen(true)
  }

  const handleSubmit = (servico: Omit<Servico, "id">) => {
    if (editingServico) {
      onEditServico(editingServico.id, servico)
      setEditingServico(undefined)
    } else {
      onAddServico(servico)
    }
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value)
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("pt-BR").format(date)
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-primary p-2">
              <Wrench className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Autobox</h1>
              <p className="text-sm text-muted-foreground">
                Gestão de Serviços
              </p>
            </div>
          </div>
          <Button onClick={() => setFormOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Novo Serviço
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total {viewMode === "month" ? "do Mês" : "Geral"}
              </CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {formatCurrency(stats.total)}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Despesas</CardTitle>
              <TrendingDown className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">
                {formatCurrency(stats.totalDespesas)}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Lucro</CardTitle>
              <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div
                className={`text-2xl font-bold ${
                  stats.lucro >= 0 ? "text-primary" : "text-destructive"
                }`}
              >
                {formatCurrency(stats.lucro)}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Quantidade de Serviços
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.quantidade}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Média</CardTitle>
              <Calendar className="h-4 w-4 text-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {formatCurrency(stats.media)}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-4">
          <div className="flex gap-2">
            <Button
              variant={viewMode === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("all")}
            >
              Todos
            </Button>
            <Button
              variant={viewMode === "month" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("month")}
            >
              Mensal
            </Button>
          </div>
          {viewMode === "month" && (
            <input
              type="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
            />
          )}
        </div>

        {/* Pendências Pendentes */}
        {(() => {
          const todasPendenciasPendentes = filteredServicos
            .flatMap((s) =>
              (s.pendencias || [])
                .filter((p) => !p.concluida)
                .map((p) => ({
                  ...p,
                  servicoId: s.id,
                  carro: s.carro,
                  cliente: s.cliente,
                }))
            )
            .filter(Boolean)

          if (todasPendenciasPendentes.length === 0) return null

          return (
            <Card className="border-primary/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-primary" />
                  Pendências Pendentes ({todasPendenciasPendentes.length})
                </CardTitle>
                <CardDescription>
                  Tarefas que ainda precisam ser concluídas
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {todasPendenciasPendentes.map((pendencia) => (
                    <div
                      key={`${pendencia.servicoId}-${pendencia.id}`}
                      className="flex items-start gap-3 p-3 rounded-md border bg-card"
                    >
                      <AlertCircle className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">{pendencia.descricao}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {pendencia.carro} - {pendencia.cliente}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )
        })()}

        {/* Services Table */}
        <Card>
          <CardHeader>
            <CardTitle>Serviços</CardTitle>
            <CardDescription>
              {viewMode === "month"
                ? `Serviços de ${new Date(selectedMonth + "-01").toLocaleDateString("pt-BR", { month: "long", year: "numeric" })}`
                : "Todos os serviços registrados"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {filteredServicos.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                Nenhum serviço encontrado
              </div>
            ) : (
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Data</TableHead>
                      <TableHead>Carro</TableHead>
                      <TableHead>Cliente</TableHead>
                      <TableHead>Tipo de Serviço</TableHead>
                      <TableHead className="text-center">Peças</TableHead>
                      <TableHead className="text-right">Valor</TableHead>
                      <TableHead className="text-right">Despesas</TableHead>
                      <TableHead className="text-right">Lucro</TableHead>
                      <TableHead className="text-right">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredServicos.map((servico) => {
                      const lucro = servico.valor - (servico.despesas || 0)
                      const pendenciasPendentes =
                        servico.pendencias?.filter((p) => !p.concluida) || []
                      const totalPendencias = servico.pendencias?.length || 0
                      const pendenciasConcluidas =
                        servico.pendencias?.filter((p) => p.concluida).length ||
                        0

                      return (
                        <TableRow key={servico.id}>
                          <TableCell>{formatDate(servico.data)}</TableCell>
                          <TableCell className="font-medium">
                            {servico.carro}
                          </TableCell>
                          <TableCell>{servico.cliente}</TableCell>
                          <TableCell>{servico.tipoServico}</TableCell>
                          <TableCell className="text-center">
                            {servico.quantidadePecas || 0}
                          </TableCell>
                          <TableCell className="text-center">
                            {totalPendencias > 0 ? (
                              <div className="flex flex-col items-center gap-1">
                                <div className="flex items-center gap-1">
                                  {pendenciasPendentes.length > 0 ? (
                                    <AlertCircle className="h-4 w-4 text-destructive" />
                                  ) : (
                                    <CheckCircle2 className="h-4 w-4 text-primary" />
                                  )}
                                  <span className="text-xs font-medium">
                                    {pendenciasPendentes.length}/{totalPendencias}
                                  </span>
                                </div>
                                {pendenciasPendentes.length > 0 && (
                                  <div className="text-xs text-muted-foreground max-w-[150px] truncate" title={pendenciasPendentes.map(p => p.descricao).join(", ")}>
                                    {pendenciasPendentes
                                      .map((p) => p.descricao)
                                      .join(", ")}
                                  </div>
                                )}
                              </div>
                            ) : (
                              <span className="text-xs text-muted-foreground">
                                Nenhuma
                              </span>
                            )}
                          </TableCell>
                          <TableCell className="text-right">
                            {formatCurrency(servico.valor)}
                          </TableCell>
                          <TableCell className="text-right text-destructive">
                            {formatCurrency(servico.despesas || 0)}
                          </TableCell>
                          <TableCell
                            className={`text-right font-medium ${
                              lucro >= 0 ? "text-primary" : "text-destructive"
                            }`}
                          >
                            {formatCurrency(lucro)}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleEdit(servico)}
                              >
                                Editar
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => onDeleteServico(servico.id)}
                              >
                                Excluir
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <ServicoForm
        open={formOpen}
        onOpenChange={(open) => {
          setFormOpen(open)
          if (!open) setEditingServico(undefined)
        }}
        onSubmit={handleSubmit}
        servico={editingServico}
      />
    </div>
  )
}
