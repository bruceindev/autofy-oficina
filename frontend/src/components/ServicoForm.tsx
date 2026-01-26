import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import type { Servico, ServicoFormData, Pendencia } from "@/types"
import { X, Check, Plus } from "lucide-react"

interface ServicoFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (servico: Omit<Servico, "id">) => void
  servico?: Servico
}

const tiposServico = [
  "Troca de óleo",
  "Alinhamento",
  "Balanceamento",
  "Revisão completa",
  "Troca de pneus",
  "Freios",
  "Suspensão",
  "Ar condicionado",
  "Elétrica",
  "Outro",
]

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value)
}

export function ServicoForm({
  open,
  onOpenChange,
  onSubmit,
  servico,
}: ServicoFormProps) {
  const [formData, setFormData] = useState<ServicoFormData>({
    carro: "",
    cliente: "",
    tipoServico: "",
    valor: "",
    quantidadePecas: "",
    despesas: "",
    observacoes: "",
    data: new Date().toISOString().split("T")[0],
  })
  const [pendencias, setPendencias] = useState<Pendencia[]>([])
  const [novaPendencia, setNovaPendencia] = useState("")

  useEffect(() => {
    if (servico) {
      setFormData({
        carro: servico.carro,
        cliente: servico.cliente,
        tipoServico: servico.tipoServico,
        valor: servico.valor.toString(),
        quantidadePecas: servico.quantidadePecas.toString(),
        despesas: servico.despesas.toString(),
        observacoes: servico.observacoes,
        data: servico.data.toISOString().split("T")[0],
      })
      setPendencias(servico.pendencias || [])
    } else {
      setFormData({
        carro: "",
        cliente: "",
        tipoServico: "",
        valor: "",
        quantidadePecas: "",
        despesas: "",
        observacoes: "",
        data: new Date().toISOString().split("T")[0],
      })
      setPendencias([])
    }
    setNovaPendencia("")
  }, [servico, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({
      carro: formData.carro,
      cliente: formData.cliente,
      tipoServico: formData.tipoServico,
      valor: parseFloat(formData.valor) || 0,
      quantidadePecas: parseInt(formData.quantidadePecas) || 0,
      despesas: parseFloat(formData.despesas) || 0,
      observacoes: formData.observacoes,
      pendencias: pendencias,
      data: new Date(formData.data),
    })
    onOpenChange(false)
  }

  const adicionarPendencia = () => {
    if (novaPendencia.trim()) {
      const nova: Pendencia = {
        id: Date.now().toString(),
        descricao: novaPendencia.trim(),
        concluida: false,
      }
      setPendencias([...pendencias, nova])
      setNovaPendencia("")
    }
  }

  const togglePendencia = (id: string) => {
    setPendencias(
      pendencias.map((p) =>
        p.id === id ? { ...p, concluida: !p.concluida } : p
      )
    )
  }

  const removerPendencia = (id: string) => {
    setPendencias(pendencias.filter((p) => p.id !== id))
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {servico ? "Editar Serviço" : "Novo Serviço"}
          </DialogTitle>
          <DialogDescription>
            Preencha os dados do serviço realizado
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="carro">Carro</Label>
              <Input
                id="carro"
                placeholder="Ex: Honda Civic 2020"
                value={formData.carro}
                onChange={(e) =>
                  setFormData({ ...formData, carro: e.target.value })
                }
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cliente">Cliente</Label>
              <Input
                id="cliente"
                placeholder="Nome do cliente"
                value={formData.cliente}
                onChange={(e) =>
                  setFormData({ ...formData, cliente: e.target.value })
                }
                required
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="tipoServico">Tipo de Serviço</Label>
              <Select
                value={formData.tipoServico}
                onValueChange={(value) =>
                  setFormData({ ...formData, tipoServico: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o tipo" />
                </SelectTrigger>
                <SelectContent>
                  {tiposServico.map((tipo) => (
                    <SelectItem key={tipo} value={tipo}>
                      {tipo}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="quantidadePecas">Quantidade de Peças</Label>
              <Input
                id="quantidadePecas"
                type="number"
                min="0"
                placeholder="0"
                value={formData.quantidadePecas}
                onChange={(e) =>
                  setFormData({ ...formData, quantidadePecas: e.target.value })
                }
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="valor">Valor do Serviço (R$)</Label>
              <Input
                id="valor"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={formData.valor}
                onChange={(e) =>
                  setFormData({ ...formData, valor: e.target.value })
                }
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="despesas">Despesas (R$)</Label>
              <Input
                id="despesas"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={formData.despesas}
                onChange={(e) =>
                  setFormData({ ...formData, despesas: e.target.value })
                }
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="data">Data</Label>
              <Input
                id="data"
                type="date"
                value={formData.data}
                onChange={(e) =>
                  setFormData({ ...formData, data: e.target.value })
                }
                required
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium">Lucro Calculado</Label>
              <div className="h-9 px-3 py-2 rounded-md border border-input bg-muted text-sm flex items-center">
                {formatCurrency(
                  (parseFloat(formData.valor) || 0) -
                    (parseFloat(formData.despesas) || 0)
                )}
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <Label>Pendências</Label>
            <div className="space-y-2 border rounded-md p-4 bg-muted/50">
              <div className="flex gap-2">
                <Input
                  placeholder="Ex: Polir, Trocar roda, Lavar..."
                  value={novaPendencia}
                  onChange={(e) => setNovaPendencia(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault()
                      adicionarPendencia()
                    }
                  }}
                />
                <Button
                  type="button"
                  onClick={adicionarPendencia}
                  disabled={!novaPendencia.trim()}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              {pendencias.length > 0 && (
                <div className="space-y-2 mt-3">
                  {pendencias.map((pendencia) => (
                    <div
                      key={pendencia.id}
                      className={`flex items-center gap-2 p-2 rounded-md border ${
                        pendencia.concluida
                          ? "bg-muted opacity-60"
                          : "bg-background"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => togglePendencia(pendencia.id)}
                        className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                          pendencia.concluida
                            ? "bg-primary border-primary"
                            : "border-input hover:border-primary"
                        }`}
                      >
                        {pendencia.concluida && (
                          <Check className="h-3 w-3 text-primary-foreground" />
                        )}
                      </button>
                      <span
                        className={`flex-1 text-sm ${
                          pendencia.concluida
                            ? "line-through text-muted-foreground"
                            : ""
                        }`}
                      >
                        {pendencia.descricao}
                      </span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removerPendencia(pendencia.id)}
                        className="h-6 w-6 p-0"
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
              {pendencias.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-2">
                  Nenhuma pendência adicionada
                </p>
              )}
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="observacoes">Observações</Label>
            <Textarea
              id="observacoes"
              placeholder="Anotações sobre o serviço..."
              value={formData.observacoes}
              onChange={(e) =>
                setFormData({ ...formData, observacoes: e.target.value })
              }
              rows={4}
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </Button>
            <Button type="submit">Salvar</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
