# TaskFlow - TODO

## Sprint 1: Setup & Autenticação
- [x] Configurar schema de banco de dados (Project, Task, ChatMessage)
- [ ] Configurar variáveis de ambiente para OpenAI e GitHub
- [x] Layout base com DashboardLayout (sidebar, header)
- [x] Página de login/register (já existe via Manus Auth)

## Sprint 2: Projetos & Tarefas
- [x] API: CRUD Projetos (criar, listar, editar, eliminar)
- [x] API: CRUD Tarefas (criar, listar, editar, eliminar, atribuir)
- [x] Página: Lista de projetos
- [x] Página: Detalhes do projeto com tarefas
- [x] Página: Lista de tarefas com filtros (status, prioridade)
- [x] Componente: Formulário de criar/editar tarefa
- [ ] Componente: Card de tarefa com drag-and-drop (opcional)

## Sprint 3: Chat IA & GitHub
- [x] Integração OpenAI API (streaming)
- [x] API: POST /api/chat (chat com IA)
- [x] Página: Interface de chat com histórico
- [x] Componente: MessageBubble com syntax highlighting
- [ ] GitHub OAuth flow (conectar conta)
- [ ] API: GET /api/github/repos (listar repositórios)
- [ ] Página: Settings/Integrations (conectar GitHub)

## Sprint 4: Dashboard & Polish
- [ ] Dashboard com métricas (tarefas por status, progresso)
- [ ] Gráficos de progresso (Chart.js ou Recharts)
- [ ] Upload de avatar de utilizador
- [ ] Notificações in-app (toast para ações)
- [ ] Loading states e error handling
- [ ] Responsive design (mobile-first)
- [ ] Testes manuais e correção de bugs
- [ ] Deploy em produção

## Funcionalidades Futuras (V2+)
- [ ] Webhooks GitHub (sincronizar issues)
- [ ] Criar PR a partir de tarefa
- [ ] Comentários em tarefas
- [ ] Notificações por e-mail
- [ ] Exportação de dados (JSON, CSV)
- [ ] Testes automatizados
- [ ] CI/CD com GitHub Actions


## Rebranding para TIL (Today I Learn)
- [x] Copiar logo TIL para diretório public
- [x] Atualizar variáveis de ambiente (VITE_APP_TITLE, VITE_APP_LOGO)
- [x] Definir paleta de cores baseada no azul turquesa (#5DD9D2)
- [x] Aplicar novo tema no index.css (dark theme por padrão)
- [x] Atualizar textos da landing page
- [x] Atualizar título e descrição do projeto
- [x] Atualizar todas as páginas com branding TIL
- [x] Testar responsividade e contraste de cores
