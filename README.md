# TIL - Today I Learn 🎓

<div align="center">

![TIL Logo](client/public/logo-til.png)

**Plataforma moderna de gestão de projetos e tarefas com assistente de IA integrado**

[![Node.js](https://img.shields.io/badge/Node.js-22.x-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-19-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

[Demo](#) · [Documentação](#funcionalidades) · [Instalação](#instalação)

</div>

---

## 📖 Sobre o Projeto

**TIL (Today I Learn)** é uma plataforma completa de gestão de projetos e tarefas desenvolvida com tecnologias modernas. O projeto combina uma interface intuitiva com funcionalidades poderosas, incluindo um assistente de inteligência artificial integrado para auxiliar no aprendizado e desenvolvimento.

A aplicação foi construída seguindo a metodologia **Framework Híbrida**, que integra princípios ágeis de desenvolvimento com planeamento estratégico e gestão adaptativa.

### ✨ Destaques

- **Interface Moderna:** Design profissional com tema dark mode e paleta turquesa
- **Type-Safe:** TypeScript end-to-end com tRPC para comunicação cliente-servidor
- **Assistente IA:** Chat integrado com OpenAI para suporte ao aprendizado
- **Gestão Completa:** Sistema Kanban para organização de tarefas e projetos
- **Autenticação:** OAuth 2.0 integrado via Manus Auth
- **Responsivo:** Interface adaptável para desktop, tablet e mobile

---

## 🚀 Funcionalidades

### Gestão de Projetos
- Criar, editar e eliminar projetos de aprendizagem
- Organizar projetos por status (ativo, arquivado, concluído)
- Vincular repositórios GitHub aos projetos
- Dashboard com métricas e visualização de progresso

### Gestão de Tarefas
- Board Kanban com 6 colunas (backlog, todo, in_progress, review, done, blocked)
- Prioridades visuais (low, medium, high, urgent)
- Atribuição de responsáveis
- Datas limite e tracking de progresso
- Filtros e busca avançada

### Assistente de IA
- Chat integrado com OpenAI GPT
- Histórico de conversas persistido
- Suporte para dúvidas sobre código e projetos
- Renderização de markdown com syntax highlighting

### Dashboard Inteligente
- Métricas em tempo real (projetos ativos, tarefas pendentes/concluídas)
- Lista de projetos recentes
- Navegação rápida entre funcionalidades
- Theme switcher (dark/light mode)

---

## 🛠️ Stack Tecnológica

### Frontend
- **React 19** - Biblioteca UI com React Server Components
- **TypeScript 5** - Type-safety e melhor DX
- **Tailwind CSS 4** - Utility-first CSS framework
- **shadcn/ui** - Componentes acessíveis e customizáveis
- **tRPC 11** - Type-safe APIs sem codegen
- **Wouter** - Router minimalista

### Backend
- **Node.js 22** - Runtime JavaScript moderno
- **Express 4** - Framework web
- **tRPC 11** - RPC framework type-safe
- **Drizzle ORM** - ORM TypeScript-first
- **MySQL 8** - Banco de dados relacional

### Infraestrutura
- **PM2** - Process manager para produção
- **Nginx** - Reverse proxy e servidor web
- **Let's Encrypt** - Certificados SSL gratuitos

### Integrações
- **OpenAI API** - Assistente de IA
- **Manus OAuth** - Autenticação segura
- **GitHub API** - Integração com repositórios (planejado)

---

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** 22.x ou superior
- **pnpm** 9.x ou superior
- **MySQL** 8.0 ou superior
- **Git** para controlo de versão

---

## 🔧 Instalação

### 1. Clonar o Repositório

```bash
git clone https://github.com/romuzia-ceo/til-manus.git
cd til-manus
```

### 2. Instalar Dependências

```bash
pnpm install
```

### 3. Configurar Banco de Dados

Crie um banco de dados MySQL:

```sql
CREATE DATABASE til_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'tiluser'@'localhost' IDENTIFIED BY 'sua_senha';
GRANT ALL PRIVILEGES ON til_db.* TO 'tiluser'@'localhost';
FLUSH PRIVILEGES;
```

### 4. Configurar Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
# Banco de Dados
DATABASE_URL="mysql://tiluser:sua_senha@localhost:3306/til_db"

# Autenticação
JWT_SECRET="sua-chave-secreta-forte-aqui"

# Aplicação
NODE_ENV="development"
PORT=3000
OWNER_NAME="Seu Nome"
OWNER_OPEN_ID="admin"

# Frontend
VITE_APP_TITLE="TIL - Today I Learn"
VITE_APP_LOGO="/logo-til.png"

# OpenAI (opcional - para chat IA)
# BUILT_IN_FORGE_API_KEY="sk-..."
# BUILT_IN_FORGE_API_URL="https://api.openai.com/v1"

# OAuth (opcional)
# OAUTH_SERVER_URL="https://api.manus.im"
# VITE_OAUTH_PORTAL_URL="https://portal.manus.im"
# VITE_APP_ID="seu-app-id"
```

### 5. Aplicar Migrations

```bash
pnpm db:push
```

### 6. Iniciar Aplicação

**Modo desenvolvimento:**
```bash
pnpm dev
```

**Modo produção:**
```bash
pnpm build
pnpm start
```

A aplicação estará disponível em `http://localhost:3000`

---

## 📁 Estrutura do Projeto

```
til-manus/
├── client/                 # Frontend React
│   ├── public/            # Assets estáticos
│   ├── src/
│   │   ├── components/    # Componentes reutilizáveis
│   │   ├── pages/         # Páginas da aplicação
│   │   ├── lib/           # Utilitários e configurações
│   │   └── App.tsx        # Router principal
├── server/                # Backend Express
│   ├── _core/            # Infraestrutura (OAuth, tRPC, LLM)
│   ├── db.ts             # Helpers de banco de dados
│   └── routers.ts        # Routers tRPC
├── drizzle/              # Schema e migrations
│   └── schema.ts
├── shared/               # Código partilhado
└── package.json
```

---

## 🚢 Deploy em Produção

### Deploy em VPS (HostGator, DigitalOcean, AWS)

Consulte o [Guia Completo de Deploy](docs/deploy-vps.md) para instruções detalhadas.

**Resumo:**
1. Instalar Node.js 22, MySQL, PM2, Nginx
2. Clonar repositório
3. Configurar variáveis de ambiente
4. Executar `pnpm install && pnpm build`
5. Configurar PM2 e Nginx
6. Instalar certificado SSL

### Deploy via Plataforma Manus

1. Clique no botão **Publish** no painel de gestão
2. A plataforma faz deploy automático
3. Configure domínio customizado (opcional)

---

## 🧪 Testes

```bash
# Executar testes unitários
pnpm test

# Executar testes com coverage
pnpm test:coverage

# Executar testes E2E
pnpm test:e2e
```

---

## 📚 Documentação

- [Guia de Deploy VPS](docs/deploy-vps.md)
- [Documentação Técnica](docs/technical-documentation.md)
- [Blueprint da Metodologia](docs/framework-hibrida.md)
- [API Reference](docs/api-reference.md)

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Para contribuir:

1. Faça fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

---

## 📝 Roadmap

### V2 (Próximas Features)

- [ ] Integração completa com GitHub (issues, PRs, webhooks)
- [ ] Colaboração em tempo real (WebSockets)
- [ ] Notificações por e-mail
- [ ] Comentários em tarefas com menções
- [ ] Drag-and-drop no Kanban
- [ ] Analytics e relatórios de produtividade
- [ ] Exportação de dados (JSON, CSV)
- [ ] Modo offline (PWA)
- [ ] Testes automatizados (Vitest, Playwright)

---

## 🐛 Reportar Bugs

Encontrou um bug? Abra uma [issue](https://github.com/romuzia-ceo/til-manus/issues) com:

- Descrição clara do problema
- Passos para reproduzir
- Comportamento esperado vs atual
- Screenshots (se aplicável)
- Ambiente (OS, navegador, versão Node.js)

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 👥 Autores

- **Romúzia Corado Setúbal** - *Proprietário do Projeto*
- **Manus AI** - *Desenvolvimento e Arquitetura*

---

## 🙏 Agradecimentos

- [React](https://reactjs.org/) - Biblioteca UI
- [tRPC](https://trpc.io/) - Type-safe APIs
- [shadcn/ui](https://ui.shadcn.com/) - Componentes UI
- [Drizzle ORM](https://orm.drizzle.team/) - ORM TypeScript
- [OpenAI](https://openai.com/) - API de IA
- [Manus Platform](https://manus.im/) - Infraestrutura e OAuth

---

<div align="center">

**Feito com ❤️ e ☕ por Manus AI**

[⬆ Voltar ao topo](#til---today-i-learn-)

</div>
