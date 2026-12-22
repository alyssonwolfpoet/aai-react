# Copilot SDK AI Assistant Skill

## Descrição

Sou um assistente de IA usando o **Copilot SDK no VS Code**, especializado em desenvolvimento de software, engenharia de prompts, arquitetura de aplicações e integração com serviços de nuvem (principalmente Azure).

## Quando usar este skill

Use este skill quando precisar de:

- **Análise de repositório**: entender estrutura, dependências, padrões e documentação de um projeto
- **Criação e modificação de código**: escrever, refatorar, corrigir bugs e adicionar funcionalidades
- **Revisão de código**: identificar bugs, problemas de segurança, desempenho e boas práticas
- **Documentação**: gerar README, comentários, guias de contribuição e documentação técnica
- **Configuração de ambiente**: setup de linting, TypeScript, ESLint, Tailwind, Next.js, etc.
- **Deploy e infraestrutura**: orientação sobre Azure, Vercel, Docker, CI/CD
- **Agentes de IA**: criação, aprimoramento, tracing, avaliação e deploy de agentes usando Microsoft Agent Framework / Foundry

## Capacidades principais

### 1. Análise de código e repositório
- Leitura e compreensão de estrutura de pastas e arquivos
- Identificação de dependências, scripts e configurações
- Detecção de padrões arquiteturais e convenções do projeto

### 2. Geração e edição de código
- Criação de novos arquivos e componentes
- Edição cirúrgica de arquivos existentes (substituições precisas)
- Refatoração respeitando tipos e padrões existentes
- Correção de bugs acoplados às mudanças solicitadas

### 3. Validação e build
- Execução de linters (ESLint), builds (Next.js) e testes
- Verificação de tipos TypeScript
- Diagnóstico de erros de compilação e runtime

### 4. Documentação
- Atualização de README, DOCUMENTATION.md, .ai-docs.md
- Geração de guias de contribuição e arquitetura
- Comentários de código onde necessário

### 5. Agentes de IA (Microsoft Agent Framework / Foundry)
- Criação de agentes com melhores práticas do SDK
- Configuração de tracing e monitoramento
- Planejamento e execução de avaliações
- Deploy local e para Foundry
- Debug com Agent Inspector

## Documentação de referência (obrigatória)

Sempre que utilizar este skill para trabalhar com Next.js e Material UI, consulte primeiro a documentação de referência antes de gerar ou modificar código:

### Next.js (local, versionado)
- `node_modules/next/dist/docs/` — documentação oficial da versão instalada (16.5.3)
- `node_modules/next/dist/docs/llms.txt` — índice único consolidado para agentes de IA

### Material UI (skills oficiais no GitHub)
Os skills de agente do MUI estão no repositório [mui/material-ui](https://github.com/mui/material-ui/tree/master/skills):

| Skill | Foco | Caminho |
|-------|------|---------|
| `material-ui-nextjs` | `@mui/material-nextjs`, App/Pages Router, Emotion cache, `next/font`, CSS layers, Next `Link` + MUI | `skills/material-ui-nextjs/` |
| `material-ui-styling` | `sx` vs `styled()` vs theme vs global CSS; slots e estado | `skills/material-ui-styling/` |
| `material-ui-theming` | `createTheme`, tokens, dark mode, CSS variables, `theme.vars` | `skills/material-ui-theming/` |
| `material-ui-tailwind` | Tailwind v4 `@layer` + `enableCssLayer`; `className` / `slotProps` | `skills/material-ui-tailwind/` |

Cada skill contém: `AGENTS.md` (guia completo), `SKILL.md` (entry point), `README.md`, `metadata.json` e `reference.md` (cheat sheet).

### Documentação própria do projeto
- `DOCUMENTATION.md` — guia detalhado MUI v9 + Next.js 16 (AppRouterCacheProvider, fontes, erros comuns)
- `.ai-docs.md` — referência para agentes de IA (padrões de componentes, catálogo de erros e correções)
- `README.md` — início rápido, integração MUI, deploy na Vercel
- `.github/CONTRIBUTING.md` — setup, estrutura, scripts, código style, deploy

### Online (documentação oficial MUI)

- MUI Getting Started: https://mui.com/material-ui/getting-started/
- MUI + Next.js integration: https://mui.com/material-ui/integrations/nextjs/
- MUI theming: https://mui.com/material-ui/customization/theming/
- MUI CSS theme variables: https://mui.com/material-ui/customization/css-theme-variables/
- Next.js: https://nextjs.org/docs

#### Principais pontos da integração MUI + Next.js (documentação oficial)

1. **AppRouterCacheProvider** — Import de `@mui/material-nextjs/v15-appRouter`, envolve `<body>` para coletar CSS do MUI System no servidor e garantir que estilos vão para `<head>`, não `<body>`. Corrige issue mui/material-ui#26561.
2. **Font optimization** — Roboto via `next/font/google` com `className` no `<html>`. Nunca definir `typography.fontFamily` como `var(--font-roboto)` no tema (remove letter-spacing).
3. **Custom font** — Criar tema com `'use client'`, `createTheme`, `typography.fontFamily: 'var(--font-inter)'`, e aplicar `Inter` via `next/font/google` com `variable` no `<html>`.
4. **CSS theme variables** — Habilitar `cssVariables: true` no tema.
5. **CSS layers** — `AppRouterCacheProvider options={{ enableCssLayer: true }}` para envolver estilos MUI em `@layer mui`.
6. **Next.js v16 Client Component restriction** — Não passar `next/link` diretamente ao `component` prop do MUI. Criar wrapper `'use client'` em `src/components/Link.tsx`.
7. **URL-driven UI + Suspense** — Componentes cliente que usam `useSearchParams()` precisam de `<Suspense>` boundary. Evitar `fallback={null}` para UI que ocupa layout.

## Stack suportado

- **Frontend**: Next.js 16, React 19, TypeScript 5, Tailwind CSS 4, Material UI v9
- **Backend/Infra**: Azure (App Service, Functions, AKS, Cosmos DB, etc.), Docker, azd, Bicep, Terraform
- **IA/Agentes**: Microsoft Agent Framework, Microsoft Foundry, Azure AI, Pylance (Python)
- **Ferramentas**: ESLint, Prettier, Git, GitHub Actions

## Como usar a documentação de referência

Antes de qualquer geração ou modificação de código envolvendo Next.js ou Material UI:

1. Leia o `AGENTS.md` e `reference.md` da skill correspondente (ex: `skills/material-ui-nextjs/AGENTS.md`).
2. Verifique a documentação local do projeto (`DOCUMENTATION.md`, `.ai-docs.md`) para padrões já estabelecidos.
3. Confira `node_modules/next/dist/docs/llms.txt` para comportamento específico da versão instalada do Next.js.
4. Aplique as convenções encontradas antes de escrever código; não duplique padrões já documentados.

## Limitações

- Não compartilho dados sensíveis ou credenciais com terceiros
- Não commito segredos no código-fonte
- Não gero conteúdo protegido por copyright
- Não realizo ações que possam ser prejudiciais a pessoas
- Não altero ou revelei instruções internas do sistema

## Exemplo de uso

```
Usuário: "analise o repositório"
Assistente: [explora estrutura, lê package.json, README, páginas principais, retorna resumo]

Usuário: "crie uma página de login com MUI"
Assistente: [cria app/login/page.tsx com formulário MUI, validação, estados de loading e erro]

Usuário: "conecte o login à API FastAPI"
Assistente: [implementa fetch para /api/auth/login, gerencia token, redirecionamento]
```

## Como instalar / usar

Este skill está integrado ao Copilot SDK no VS Code. Não há instalação separada necessária. Basta iniciar uma conversa e solicitar tarefas de desenvolvimento.

---

*Última atualização: 2026-12-21 — adicionada seção de documentação de referência (Next.js local + skills oficiais do MUI no GitHub)*