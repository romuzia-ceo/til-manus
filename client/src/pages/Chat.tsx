import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { Loader2, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Streamdown } from "streamdown";

export default function Chat() {
  const { user } = useAuth();
  const [message, setMessage] = useState("");
  
  const { data: history, isLoading: historyLoading } = trpc.chat.history.useQuery({ limit: 50 });
  const utils = trpc.useUtils();
  
  const sendMessage = trpc.chat.send.useMutation({
    onSuccess: () => {
      utils.chat.history.invalidate();
      setMessage("");
    },
    onError: (error) => {
      toast.error("Erro ao enviar mensagem: " + error.message);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    sendMessage.mutate({ message });
  };

  return (
    <DashboardLayout>
      <div className="h-full flex flex-col">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">🤖 Assistente <span className="text-primary">TIL</span></h1>
          <p className="text-muted-foreground mt-2">
            Tire dúvidas, peça explicações e obtenha sugestões para seus projetos de aprendizagem
          </p>
        </div>

        <Card className="flex-1 flex flex-col">
          <CardHeader>
            <CardTitle>Assistente Inteligente TIL</CardTitle>
            <CardDescription>
              Seu parceiro de aprendizagem com inteligência artificial
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col">
            <div className="flex-1 overflow-y-auto space-y-4 mb-4 p-4 border rounded-lg bg-muted/20">
              {historyLoading ? (
                <div className="flex items-center justify-center h-full">
                  <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
                </div>
              ) : history && history.length > 0 ? (
                history.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-4 ${
                        msg.role === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-card text-card-foreground border'
                      }`}
                    >
                      {msg.role === 'assistant' ? (
                        <Streamdown>{msg.content}</Streamdown>
                      ) : (
                        <p className="whitespace-pre-wrap">{msg.content}</p>
                      )}
                      <p className="text-xs opacity-70 mt-2">
                        {new Date(msg.createdAt).toLocaleString('pt-PT')}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex items-center justify-center h-full text-muted-foreground">
                  <div className="text-center space-y-2">
                    <p className="text-lg">👋 Olá! Sou o assistente TIL.</p>
                    <p className="text-sm">Como posso ajudar no seu aprendizado hoje?</p>
                  </div>
                </div>
              )}
              
              {sendMessage.isPending && (
                <div className="flex justify-start">
                  <div className="bg-card text-card-foreground border rounded-lg p-4">
                    <Loader2 className="w-5 h-5 animate-spin" />
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="flex gap-2">
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Digite sua mensagem..."
                disabled={sendMessage.isPending}
                className="flex-1"
              />
              <Button type="submit" disabled={sendMessage.isPending || !message.trim()}>
                {sendMessage.isPending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
