# 1. Objetivo do frontend (a “estrela guia”)

O Sagnus-ERP-Frontend precisa entregar 3 coisas com excelência:

*   **Tela tipo Forms (data-entry)**
    *   Navegação por teclado (Enter, Tab, Shift+Tab, F7/F8 etc. se você quiser simular)
    *   Validação imediata por campo (como WHEN-VALIDATE-ITEM)
    *   Feedback rápido, sem “refresh mental”
*   **Grid pesado (multirow)**
    *   Edição inline
    *   Copiar/colar (Excel-like)
    *   Duplicar registro / duplicar campo
    *   Paginação/virtualização e performance
*   **Shell do ERP**
    *   Menu/atalhos
    *   Abas / múltiplas telas abertas
    *   Permissões/roles
    *   Logs/telemetria de erros

# 2. Stack recomendada (decisão pragmática)

Como você é 1 pessoa e o grid é o “coração”, eu iria de:

### Opção A (minha recomendação): React + TypeScript + Vite
*   Ecossistema forte, fácil integrar libs de grid
*   TanStack Query para caching/estado server
*   Excelente produtividade com componentes
*   **Grid:**
    *   Se você quer “Forms feelings” e grid realmente pesado: **AG Grid** (Community ou Enterprise).
    *   Se você quer evitar depender demais: dá pra começar com **TanStack Table** + virtualização, mas vai gastar mais tempo para chegar no “Forms-like”.
*   **Minha visão técnica:** para ERP com edição multirow e recursos “Excel”, AG Grid economiza meses. Você paga com dependência de vendor, mas ganha maturidade e tempo.

### Opção B: Angular
*   Mais “enterprise”, mais opinativo
*   Bom para times, mas sozinho costuma ser mais pesado (arquitetura + boilerplate)

### Opção C: Flutter Web
*   UI consistente, mas ERP pesado no browser + grid “Excel-like” pode ficar mais trabalhoso
*   Ótimo para apps híbridos, menos óbvio para ERP com grid avançado

**Se quiser uma decisão objetiva:** React + AG Grid + TanStack Query.

# 3. Arquitetura do frontend (DDD “compatível”, sem exagero)

## 3.1. Macroestrutura (monorepo)
Eu faria um monorepo (pnpm ou npm workspaces):
*   `apps/sagnus-shell` (layout, auth, menu, tabs, routing)
*   `apps/sagnus-admin` (ou “sagnus-erp” único, dependendo do tamanho)
*   `packages/ui` (design system + componentes)
*   `packages/core` (auth client, http client, error handling, feature flags)
*   `packages/contracts` (tipos gerados do OpenAPI/GraphQL)
*   `packages/grid` (wrappers e padrões do grid: copy/paste, duplicar, validação)

## 3.2. Separação por “features” (muito melhor que por “tipo”)
Exemplo:
*   `features/pessoa/` -> `screens/`, `components/`, `services/`, `hooks/`, `mappers/`
*   `features/nfe/`
*   `features/estoque/`
*   `features/financeiro/`

## 3.3. State management
*   **TanStack Query** para dados do servidor
*   **Zustand** (ou Redux Toolkit) só para estado local/global leve (tabs abertas, preferências, atalhos, etc.)

# 4. Contrato com backend (o ponto crítico)

Você tem BCs e gateway. O frontend precisa de contrato estável:

### Caminho 1: REST primeiro (recomendado)
*   Gateway expõe OpenAPI
*   Front gera client tipado (ex: openapi-typescript + fetch wrapper)
*   Você ganha previsibilidade e debug simples

### Caminho 2: GraphQL já (quando você tiver UI bem dinâmica)
*   Bom para compor telas com múltiplos BCs
*   Mas exige governança (schema, breaking changes, caching)

### Minha proposta híbrida:
*   **REST** para comandos/fluxos CRUD
*   **GraphQL** para telas compostas (dashboard, consultas ricas)
*   Começa com REST e deixa o “gancho” pronto.

# 5. O “Forms Mode”: como reproduzir Oracle Forms na Web

Aqui é onde a maioria falha. O segredo é tratar como um “motor”:

## 5.1. Conceitos equivalentes
*   Block (Forms) → “DataSet / GridModel”
*   Record status (NEW/CHANGED/QUERY) → `rowState: 'new'|'dirty'|'clean'|'deleted'`
*   Triggers → pipeline de eventos UI:
    *   `onEnterField`, `onChange`, `onBlur`, `onValidate`, `onCommit`
*   KEY-COMMIT → “commit pipeline”:
    *   Validação client
    *   Validação server
    *   Persistência
    *   Refresh com versão/etag

## 5.2. Recurso obrigatório: copiar/colar e duplicar
Implementação típica:
*   **Copiar:** exporta seleção para TSV/CSV
*   **Colar:** parse TSV e aplica em batch (com validação)
*   **Duplicar registro:** clona row, zera PK e campos “auditoria”
*   **Duplicar campo:** aplica valor para linhas selecionadas (multi-edit)

## 5.3. Validação “Forms-like”
*   Validação imediata por campo (client)
*   Validações cruzadas (client ou server)
*   Erro precisa aparecer no campo e na linha, e também num painel de mensagens (como Forms)

# 6. Segurança e sessão (sem dor de cabeça)
*   Autenticação via gateway (JWT)
*   Refresh token (se existir) com interceptors
*   RBAC no frontend só para UX; autoridade é backend
*   “Permission map” carregado ao logar e cacheado

# 7. Performance (o que vai te morder cedo)
Checklist de ERP:
*   [ ] Virtualização de linhas no grid
*   [ ] Paginação server-side (ou infinite scroll)
*   [ ] Filtros server-side
*   [ ] Debounce inteligente em filtros
*   [ ] Evitar renders desnecessários (memoização)
*   [ ] Bundle splitting por feature

# 8. Entregas por fases (plano executável)

### Fase 0 — Fundação (1ª entrega “real”)
*   Repo + monorepo
*   Shell (layout, menu lateral, tabs)
*   Login + rota protegida
*   Padrão de erros (toast + painel)
*   Cliente HTTP + TanStack Query
*   **Saída:** você entra no sistema e navega.

### Fase 1 — Grid base (o coração)
*   Componente SagnusGrid com:
    *   Inline edit
    *   Seleção múltipla
    *   Copiar/colar
    *   Duplicar linha
    *   Validação básica
*   Tela piloto (ex: Pessoa/Cliente ou Produto)
*   **Saída:** “isso parece Forms”.

### Fase 2 — CRUD completo + regras
*   Listagem + edição + inclusão
*   Validação server (mensagens por campo)
*   Auditoria: criado/alterado por, datas

### Fase 3 — UX avançada
*   Atalhos globais (Ctrl+S salvar, F4 pesquisar, etc.)
*   Busca avançada
*   Preferências do usuário (colunas visíveis, ordem)

### Fase 4 — Observabilidade e qualidade
*   Sentry (ou equivalente)
*   Métricas de API (timing)
*   Testes e2e (Playwright)
*   Contratos (OpenAPI snapshot)

# 9. Padrões de código (para não virar bagunça)
*   TypeScript strict
*   ESLint + Prettier
*   “No relative hell”: aliases `@core`, `@ui`, `@features`
*   “API errors padrão”: `ApiError { code, message, fieldErrors[] }`
*   “Mapper layer” para traduzir DTO → ViewModel (evita UI acoplada no backend)

# 10. Próximo passo: já te deixo um “blueprint” prático

Se você topar a linha **React + Vite + TS + TanStack Query + AG Grid**, o blueprint inicial seria:

1.  `sagnus-shell`: AppLayout + Router + Tabs + Menu
2.  `packages/core/http`: fetch wrapper + auth interceptor + error normalization
3.  `packages/grid`: SagnusGrid + useClipboard + useRowState
4.  `features/corp-pessoa`: primeira tela piloto

E já definimos o “contrato de tela”:
Endpoints mínimos para a tela piloto:
*   `GET /corp/pessoas?filtro...`
*   `GET /corp/pessoas/{id}`
*   `POST /corp/pessoas`
*   `PUT /corp/pessoas/{id}`