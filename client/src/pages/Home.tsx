import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { Streamdown } from 'streamdown';

export default function Home() {
  const { user, loading, isAuthenticated } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isAuthenticated) {
    window.location.href = '/dashboard';
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            {APP_LOGO && <img src={APP_LOGO} alt="Logo" className="h-8" />}
            <h1 className="text-xl font-bold">{APP_TITLE}</h1>
          </div>
          <a href={getLoginUrl()}>
            <Button>Entrar</Button>
          </a>
        </div>
      </header>

      <main className="flex-1">
        <section className="container py-24 space-y-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="text-5xl font-bold tracking-tight">
              <span className="text-primary">Today I Learn</span> - Gestão Inteligente de Projetos
            </h2>
            <p className="text-xl text-muted-foreground">
              Plataforma moderna de gestão de tarefas e projetos com assistente de IA integrado. Aprenda, organize e evolua todos os dias.
            </p>
            <div className="flex gap-4 justify-center pt-4">
              <a href={getLoginUrl()}>
                <Button size="lg">Começar Agora</Button>
              </a>
            </div>
          </div>
        </section>

        <section className="container py-16">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 border rounded-lg space-y-2 hover:border-primary transition-colors">
              <h3 className="text-xl font-semibold text-primary">📚 Aprenda Diariamente</h3>
              <p className="text-muted-foreground">
                Organize seus projetos de aprendizagem e acompanhe seu progresso com métricas detalhadas.
              </p>
            </div>
            <div className="p-6 border rounded-lg space-y-2 hover:border-primary transition-colors">
              <h3 className="text-xl font-semibold text-primary">✅ Tarefas Inteligentes</h3>
              <p className="text-muted-foreground">
                Sistema Kanban completo com prioridades, status e atribuição de responsáveis.
              </p>
            </div>
            <div className="p-6 border rounded-lg space-y-2 hover:border-primary transition-colors">
              <h3 className="text-xl font-semibold text-primary">🤖 Assistente IA</h3>
              <p className="text-muted-foreground">
                Chat integrado com inteligência artificial para tirar dúvidas e obter sugestões.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-8">
        <div className="container text-center text-sm text-muted-foreground">
          <p>TIL - Today I Learn © 2025 | Aprenda algo novo todos os dias</p>
        </div>
      </footer>
    </div>
  );
}
