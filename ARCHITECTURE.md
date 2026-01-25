# Estratégia e Decisões de Arquitetura

> **LEITURA OBRIGATÓRIA**: Este documento serve como a fonte da verdade para a visão arquitetural do frontend Sagnus.
> Todos os agentes devem consultar este arquivo para entender o estado atual e a evolução planejada.

## 🎯 Visão Arquitetural

**Estado Alvo:** Monorepo + Vertical Slice Architecture + Feature-Sliced Design (FSD).

## 🧭 Estratégia Atual (Registro de Decisão)

### Contexto
Estamos em uma fase de desenvolvimento ativo onde a velocidade de iteração é crucial, mas antecipamos um crescimento significativo na complexidade do domínio (ERP).

### Decisão
Adotamos uma **Arquitetura Evolutiva Híbrida**:

1.  **Estrutura do Repositório**: Atualmente um repositório único com modularidade baseada em pastas.
2.  **Organização do Código**: Adoção dos princípios de **Feature-Sliced Design (FSD)** Adaptado:
    - `app/`: Configurações globais, roteamento e providers.
    - `features/`: Fatias verticais de negócio (Auth, ADM, etc.).
    - `shared/`: Primitivas reutilizáveis (UI Kit, Utils).
3.  **Future-Proofing**: Estruturamos o código *agora* de forma a permitir uma migração facilitada para um **Monorepo** (`apps/*`, `packages/*`) no futuro, sem necessidade de reescritas massivas.

### O "Porquê"
Escolhemos este caminho para evitar o *over-engineering* prematuro (tooling complexo de monorepo) enquanto prevenimos o anti-pattern "Big Ball of Mud". Organizamos por **Vertical Slices** (Features) para garantir alta coesão e baixo acoplamento.

---

## 📚 Fundamentação das Escolhas Tecnológicas

Esta seção detalha os motivos arquiteturais para cada ferramenta escolhida, contrastando com desafios reais de ERPs grandes e fazendo analogias com stacks clássicas (Oracle Forms/Delphi).

### 1. Por que pnpm (e não npm/yarn)

**O Problema Real (ERP Grande)**
ERPs crescem exponencialmente em dependências (UI, grids, validação, i18n) e times. A dor clássica é: instalação lenta, `node_modules` gigantesco, "na minha máquina funciona", e lockfiles instáveis.

**A Solução pnpm**
*   **Instalação rápida e consistente**: Usa um *store* global de pacotes e hard links. Resultado: menos download, menos disco, mais velocidade.
*   **node_modules "estrito"**: Impede dependências fantasmas (usar um pacote sem declarar no package.json). Isso melhora a governança de dependências a longo prazo.
*   **Lockfile determinístico**: builds repetíveis e upgrades controlados, crucial para estabilidade de ERP.

> **Analogia Oracle/Delphi**: O pnpm é como impor regras de compilação rígidas para não depender de units "por estar no path do sistema". Cortamos inconsistências de ambiente pela raiz.

### 2. Por que Vite (e não Webpack/CRA)

**O Problema Real**
Telas complexas, muitos componentes e hot reload constante. Se o dev server for lento, perde-se horas por semana.

**A Solução Vite**
*   **Dev Server Instantâneo**: Usa ES Modules nativos no desenvolvimento. Compila apenas o necessário.
*   **Build Moderno**: Usa bundlers de alta performance (Rollup/ESBuild) para produção.
*   **Sem Lock-in**: Base agnóstica, não nos prende a um starter opinativo, facilitando migrações futuras (ex: Micro-frontends).

> **Analogia Forms**: O Vite devolve a sensação de feedback imediato de um runtime desktop. Apertou F9 (Run), apareceu. Sair do ciclo lento de "recompilar o mundo" do Webpack antigo.

### 3. Por que Tailwind v4

**O Problema Real**
ERPs sofrem quando cada tela inventa um padding, um tom de cinza ou uma classe CSS nova. Vira um "Frankenstein" difícil de manter.

**A Solução Tailwind v4**
*   **Tokens como Contrato**: Cores, radius, spacing e tipografia definidos centralmente (`index.css` / theme) viram a fonte da verdade.
*   **Performance**: A v4 reduz fricção de configuração e melhora a integração com o pipeline moderno.
*   **Disciplina**: Força a mesma linguagem visual em todo o sistema.

> **Analogia Delphi/VCL**: No Delphi, componentes tinham propriedades padrão coerentes (fonte, cor). Tailwind + Tokens trazem essa consistência sistêmica para a web.

### 4. Por que shadcn/ui (Ownership)

**O Problema Real**
Depender de bibliotecas de componentes "caixa preta" gigantes. Você fica refém para customizar grids, temas ou acessibilidade.

**A Solução shadcn/ui**
*   **Você possui o código**: Não é uma lib instalada, é um gerador de código que você copia para seu repo (`src/shared/components`).
*   **Customização Total**: Adaptamos o componente sem brigar com APIs públicas restritas.
*   **Design System Real**: Combinado com os tokens do Tailwind, sua aplicação vira um produto coeso, não um mosaico de libs.

> **Analogia Delphi**: É como criar seus próprios componentes herdados (`TMyButton`) em vez de depender de uma suite de terceiros que pode ser descontinuada. Controle > Dependência.

### 5. Por que TanStack Router

**O Problema Real**
Navegação em ERP envolve: rotas protegidas, permissões por módulo, breadcrumbs, layouts complexos (MDI/AppShell) e lazy-loading.

**A Solução TanStack Router**
*   **Tipagem Forte**: Segurança de tipos nas rotas e parâmetros.
*   **Escala com Features**: Alinhado com arquitetura de feature-slicing.
*   **Ecossistema**: Integração natural com TanStack Query (cache/estado de servidor).

### 6. Paralelo com Stacks Clássicas (Oracle Forms / Delphi)

Estamos recriando, de forma moderna, o que essas ferramentas ofereciam "de graça":

| Stack Clássica (Forms/Delphi) | Stack Sagnus Web (Moderno) |
| :--- | :--- |
| **Layout/Canvas/MDI** | `AppShell` + `Vite` + `Tailwind` |
| **Biblioteca Visual Consistente** | `shadcn/ui` + `Tokens` |
| **Estado de Sessão (Globals)** | `Zustand` (Sprint 0.6) |
| **Triggers / Eventos de DB** | `Axios Interceptors` (Sprint 0.5) |
| **Data Block / Requery** | `TanStack Query` (Futuro) |

⚠️ **Risco**: Na web, estado distribuído pode virar caos. Por isso a disciplina no gerenciamento de estado (0.5 -> 0.6) é vital.

### 7. Sinais de Saúde da Arquitetura Atual

- ✅ **Não é Monorepo ainda**: Evita distração de governança prematura.
- ✅ **Estrutura Híbrida (App/Features/Shared)**: Equilíbrio perfeito para crescer.
- ✅ **AppShell cedo**: Prioridade para a estrutura (shell) do ERP.
- ✅ **Router Tipo-Seguro**: Elimina uma classe inteira de bugs futuros.
- ✅ **Tokens como Fonte da Verdade**: Design system nascendo corretamente.

### 8. Principais Riscos e Mitigações

| Risco | Mitigação |
| :--- | :--- |
| **UI sem padrão de forms** | Definir kit mínimo (FormField, Label, Error, Mask) cedo (Sprints 0.x/1.x). |
| **Estado de Auth espalhado** | Centralizar em Stores (Zustand) + Interceptors, definindo regras claras de refresh/401. |
| **Grid Pesado** | Manter arquitetura compatível com libs robustas (AG Grid / TanStack Table) para o futuro. |

## 📅 Roadmap de Decisões Próximas (Sprints)

### Sprint 0.5 — Axios + Interceptors ("Contrato de Rede") 🚧
- **Objetivo**: Padronizar baseURL, headers, tratamento de erros, logs e refresh tokens.

### Sprint 0.6 — Auth Store (Zustand)
- **Objetivo**: Estado único de verdade (Usuario, Roles, Tokens, Flags). Guards de rota.

### Sprint 0.7 — Login Real
- **Objetivo**: Fluxos completos de autenticação, loading states, redirecionamentos e setup de permissões.

---
*Última atualização: 2026-01-25*
