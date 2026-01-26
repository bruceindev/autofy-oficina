import { useState, useEffect } from "react"
import { Login } from "./components/Login"
import { Dashboard } from "./components/Dashboard"
import type { Servico } from "@/types"

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [servicos, setServicos] = useState<Servico[]>([])

  // Ativar dark mode por padrão
  useEffect(() => {
    document.documentElement.classList.add("dark")
  }, [])

  // Carregar serviços do localStorage
  useEffect(() => {
    const saved = localStorage.getItem("autobox-servicos")
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        setServicos(
          parsed.map((s: any) => ({
            ...s,
            data: new Date(s.data),
            quantidadePecas: s.quantidadePecas || 0,
            despesas: s.despesas || 0,
            pendencias: s.pendencias || [],
          }))
        )
      } catch (e) {
        console.error("Erro ao carregar serviços:", e)
      }
    }
  }, [])

  // Salvar serviços no localStorage
  useEffect(() => {
    if (servicos.length > 0 || localStorage.getItem("autobox-servicos")) {
      localStorage.setItem(
        "autobox-servicos",
        JSON.stringify(servicos)
      )
    }
  }, [servicos])

  const handleAddServico = (servico: Omit<Servico, "id">) => {
    const newServico: Servico = {
      ...servico,
      id: Date.now().toString(),
    }
    setServicos([...servicos, newServico])
  }

  const handleEditServico = (id: string, servico: Omit<Servico, "id">) => {
    setServicos(
      servicos.map((s) => (s.id === id ? { ...servico, id } : s))
    )
  }

  const handleDeleteServico = (id: string) => {
    if (confirm("Tem certeza que deseja excluir este serviço?")) {
      setServicos(servicos.filter((s) => s.id !== id))
    }
  }

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />
  }

  return (
    <Dashboard
      servicos={servicos}
      onAddServico={handleAddServico}
      onEditServico={handleEditServico}
      onDeleteServico={handleDeleteServico}
    />
  )
}

export default App
