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
              Gestão de Tarefas com <span className="text-primary">Inteligência Artificial</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Organize seus projetos, gerencie tarefas e conte com um assistente de IA para aumentar sua produtividade.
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
            <div className="p-6 border rounded-lg space-y-2">
              <h3 className="text-xl font-semibold">Projetos Organizados</h3>
              <p className="text-muted-foreground">
                Crie e gerencie múltiplos projetos de desenvolvimento com facilidade.
              </p>
            </div>
            <div className="p-6 border rounded-lg space-y-2">
              <h3 className="text-xl font-semibold">Tarefas Inteligentes</h3>
              <p className="text-muted-foreground">
                Organize tarefas por status, prioridade e atribua para membros da equipa.
              </p>
            </div>
            <div className="p-6 border rounded-lg space-y-2">
              <h3 className="text-xl font-semibold">Assistente de IA</h3>
              <p className="text-muted-foreground">
                Converse com IA para obter ajuda com código, explicações e sugestões.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-8">
        <div className="container text-center text-sm text-muted-foreground">
          <p>TaskFlow - Gestão de Tarefas com IA © 2025</p>
        </div>
      </footer>
    </div>
  );
}
