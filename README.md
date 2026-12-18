# Auxiliador IA - Sprint I Protótipos de Tela

Sistema de auxílio aos estudos desenvolvido para a disciplina de APS (Análise e Projeto de Sistemas).

## 📋 Sobre o Projeto

O **Auxiliador IA** é uma aplicação web que atua como assistente de estudos, permitindo aos usuários:
- Conversar com IA para explicações de conteúdos acadêmicos
- Fazer upload e análise de documentos (PDFs, etc.)
- Gerenciar histórico de conversas
- Organizar arquivos de estudo
- Configurar preferências pessoais

## 🛠️ Tecnologias Utilizadas

- **Next.js 16.5.3** - Framework React com App Router
- **React 19.3.1** - Biblioteca de interface
- **Material UI (MUI) 6** - Componentes de UI
- **Tailwind CSS 4** - Estilização utilitária
- **TypeScript 5** - Tipagem estática
- **FastAPI (Backend)** - API REST para autenticação e dados

## 📱 Telas Implementadas (Sprint I)

### 1. Tela de Login (`/login`)
- Autenticação via OAuth2 (email/senha)
- Validação de formulário
- Redirecionamento para dashboard após login
- Link para cadastro de nova conta

![Tela de Login](image0.png)

### 2. Tela de Cadastro (`/register`)
- Registro de novo usuário (email/senha)
- Validação de senha (mínimo 6 caracteres)
- Redirecionamento para login após sucesso

### 3. Dashboard (`/dashboard`) - Página Inicial
- Sidebar de navegação com links para:
  - Novo Chat
  - Histórico
  - Meus Arquivos
  - Configurações/Perfil
- Cards de estatísticas (usuários, arquivos, uptime)
- Status dos serviços (API FastAPI, Ollama, Banco de Dados)

![Visão Geral do Sistema](image1.png)

### 4. Conversa/Chat (`/conversa`) - Funcionalidade Principal
- Interface de chat com IA
- Campo de entrada de mensagem
- Botões de ação rápida:
  - Explicar Cálculo I
  - Resumir PDF
  - Pesquisar na web

### 5. Perfil/Configurações (`/perfil`)
- Exibição de foto de perfil
- Campos de nome e email (somente leitura)
- Preferências de tema (Claro/Escuro/Automático)
- Opção de salvar histórico de conversas
- Botão para salvar configurações

### 6. Enviar Arquivos (`/enviar-arquivos`)
- Upload de documentos para análise

![Envio de Arquivos](image2.png)

### 7. Histórico (`/historico`)
- Visualização do histórico de conversas

### 8. Meus Arquivos (`/meus-arquivos`)
- Gerenciamento de arquivos do usuário

### 9. Novo Chat (`/novo-chat`)
- Iniciar nova conversa

### 10. Painel Administrativo (`/painel-administrativo`)
- Interface de administração do sistema

### 11. Visualizar Documento (`/visualizar-documento`)
- Visualização de documentos carregados

## 🎨 Wireframe/Storyboard

O arquivo `Storyboard Wireframe do Auxiliador IA.png` contém o wireframe inicial do sistema, mostrando o fluxo de navegação e layout das principais telas.

![Storyboard Wireframe do Auxiliador IA](Storyboard%20Wireframe%20do%20Auxiliador%20IA.png)

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+
- Backend FastAPI rodando (configurar `NEXT_PUBLIC_BASE_URL`)

### Instalação
```bash
npm install
```

### Desenvolvimento
```bash
npm run dev
```
Acesse [http://localhost:3000](http://localhost:3000)

### Build de Produção
```bash
npm run build
npm start
```

## 📦 Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz:
```env
NEXT_PUBLIC_BASE_URL=http://localhost:8000
```

## 📁 Estrutura do Projeto

```
app/
├── login/                 # Tela de login
├── register/              # Tela de cadastro
├── dashboard/             # Dashboard principal
├── conversa/              # Chat com IA
├── perfil/                # Perfil e configurações
├── enviar-arquivos/       # Upload de arquivos
├── historico/             # Histórico de conversas
├── meus-arquivos/         # Gerenciamento de arquivos
├── novo-chat/             # Nova conversa
├── painel-administrativo/ # Painel admin
└── visualizar-documento/  # Visualizador de docs
```

## 📝 Sprint I - Entrega

### Sprint Goal
Desenvolver os protótipos de interface do sistema Auxiliador IA, contemplando as principais telas do projeto, permitindo visualizar o fluxo de navegação e a interação do usuário com o sistema com todas suas funcionalidades.

### Data de Entrega
21 de setembro de 2026, 08:00

### Issues do GitHub (a serem criadas)
- [ ] Issue 1: Protótipo da Tela de Login
- [ ] Issue 2: Protótipo da Tela de Cadastro de Usuário
- [ ] Issue 3: Protótipo da Tela de Dashboard (Página Inicial)
- [ ] Issue 4: Protótipo da Tela de Gerenciamento de Dados/Funcionalidade Principal (Conversa/Chat)
- [ ] Issue 5: Protótipo da Tela de Configurações/Perfil

### Milestone
**Sprint I - Protótipos de Tela** - Due: 2026-09-21

## 🔗 Links Úteis

- [Repositório GitHub](https://github.com/alyssonwolfpoet/aai-react)
- [Next.js Documentation](https://nextjs.org/docs)
- [MUI Documentation](https://mui.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)

## 📄 Licença

Projeto acadêmico para disciplina de APS.
