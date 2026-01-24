# Sagnus Web

**Frontend do Sagnus ERP** — _Sistema de Arquitetura e Gestão de Núcleos Unificados de Software_.

Este projeto representa o novo frontend web do Sagnus, desenvolvido com foco em:

*   Arquitetura moderna
*   Separação clara de responsabilidades
*   Escalabilidade para um ERP de médio/grande porte
*   Substituição progressiva de interfaces legadas (ex.: Oracle Forms)

## 🎯 Objetivo

Construir uma aplicação frontend moderna para o Sagnus ERP, começando pelo módulo ADM/Login, com uma base técnica sólida que permita:

*   Evolução incremental
*   Fácil manutenção
*   Futura extração para monorepo
*   Integração limpa com APIs REST / OpenAPI (e futuramente GraphQL)

## 🧱 Stack Tecnológica

### Core
*   **React + TypeScript**
*   **Vite** (bundler e dev server)
*   **pnpm** (gerenciador de pacotes)

### UI / Estilo
*   **Tailwind CSS v4**
*   **shadcn/ui** (Design System baseado em componentes)
*   Tokens de tema via CSS variables (`globals.css`)

### Navegação
*   **TanStack Router** (v1.156)

### Estado e Integração (próximos sprints)
*   **Zustand** (auth store)
*   **Axios** (client HTTP + interceptors)
*   **Zod** (validação de formulários)

## 📁 Estrutura de Pastas

```text
src/
├─ app/                    # Camada de aplicação (bootstrap, router, shell)
│  ├─ App.tsx
│  ├─ routes/
│  │  └─ router.tsx
│  └─ shell/
│     └─ AppShell.tsx
│
├─ features/               # Features isoladas por domínio
│  ├─ auth/
│  │  └─ pages/
│  │     └─ LoginPage.tsx
│  └─ adm/
│     └─ pages/
│        └─ AdmHomePage.tsx
│
├─ shared/                 # Código transversal e reutilizável
│  ├─ components/
│  │  └─ ui/               # Componentes shadcn/ui
│  ├─ lib/                 # Utilitários (cn, helpers, etc.)
│  ├─ hooks/
│  └─ styles/
│     └─ globals.css       # Tailwind v4 + tokens de tema
│
└─ main.tsx                # Entry point
```

## 🎨 Estilo e Design System

*   O projeto utiliza **Tailwind CSS v4**
*   O arquivo `src/shared/styles/globals.css` é a fonte da verdade do tema
*   Tokens de cor e raio são definidos via CSS variables (padrão shadcn)
*   Componentes UI são gerados e gerenciados via `shadcn/ui`

**Exemplo de import de componente:**
```tsx
import { Button } from "@/shared/components/ui/button";
```

## 🧭 Rotas (atual)

| Rota | Descrição |
| :--- | :--- |
| `/` | Redireciona para `/login` |
| `/login` | Tela de login (stub – Sprint 0) |
| `/adm` | Área administrativa (stub) |

*Guards de autenticação serão adicionados nos próximos sprints.*

## ▶️ Como rodar o projeto

### Pré-requisitos
*   Node.js 20+ (ou 18+ LTS)
*   pnpm habilitado

### Instalação
```bash
pnpm install
```

### Executar em desenvolvimento
```bash
pnpm dev
```

Acesse: [http://localhost:5173](http://localhost:5173)

## 🧪 Estado atual do projeto

**Sprint 0 — Bootstrap (concluído)**
*   [x] Vite + React + TypeScript
*   [x] Tailwind CSS v4
*   [x] shadcn/ui configurado
*   [x] Router + AppShell
*   [x] Estrutura base de features

### Próximos passos
*   [ ] **Sprint 0.5** — Axios + interceptors
*   [ ] **Sprint 0.6** — Auth store (Zustand)
*   [ ] **Sprint 0.7** — Login com validação (Zod)
*   [ ] **Sprint 0.8** — Guard de rotas (/adm)
*   [ ] **Sprint 0.9** — Stub de contracts (OpenAPI-first)

## 🏗️ Evolução futura

Este projeto ainda não é um monorepo, por decisão intencional.

Após estabilização do Login e do módulo ADM, o frontend será promovido para uma estrutura de monorepo, com separação em:
*   `apps/sagnus-web`
*   `packages/ui`
*   `packages/contracts`
*   `packages/core`

## 📌 Observações Arquiteturais
*   Evita-se acoplamento direto entre features
*   Tudo que é transversal fica em `shared/`
*   Imports usam alias `@/` (configurado via TS + Vite)
*   Decisões arquiteturais são versionadas via ADRs no repositório principal

## 📝 Licença

Projeto privado — uso restrito ao ecossistema Sagnus ERP.