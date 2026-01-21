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
import type { Servico, ServicoFormData } from "@/types"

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
    }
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
      data: new Date(formData.data),
    })
    onOpenChange(false)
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
