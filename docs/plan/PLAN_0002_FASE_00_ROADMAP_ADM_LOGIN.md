# Roadmap do Frontend (fase ADM + Login)

## Fase 0 — Repositório e base (1ª entrega técnica)

1.  **Criar repo sagnus-frontend** (monorepo com workspaces)
    *   **Estrutura:**
        *   `apps/sagnus-shell`
        *   `packages/core`
        *   `packages/ui`
        *   `packages/contracts`
        *   `packages/grid`

2.  **Setup padrão:**
    *   Vite + React + TS
    *   ESLint + Prettier
    *   React Router
    *   TanStack Query + Zustand
    *   Tailwind + shadcn/ui

### DoD (Definition of Done)
*   [ ] `pnpm i` funciona
*   [ ] `pnpm dev` sobe o shell
*   [ ] Rota `/health` (ou home) renderiza

---

## Fase 1 — Autenticação (ADM/Login) (primeiro valor real)

1.  **Páginas:**
    *   `/login`
    *   `/` (privado)

2.  **packages/core:**
    *   `httpClient` (fetch/axios) com baseURL do gateway
    *   `authStore` (Zustand) com sessão em memória
    *   `refreshLock` (fila de refresh)

3.  **Integração com gateway (ADR-1003):**
    *   `POST /adm/auth/login`
    *   `POST /adm/auth/refresh`
    *   `POST /adm/auth/logout`
    *   `GET /adm/me`

### DoD
*   [ ] Login ok → entra no shell
*   [ ] 401 → tenta refresh → repete request
*   [ ] Falha no refresh → volta pro login com “Sessão expirada”
*   [ ] Logout limpa sessão

---

## Fase 2 — Shell ERP (base “Forms-like”)

1.  **Layout:**
    *   **Topbar:** usuário/logoff/ambiente
    *   **Sidebar:** menu por permissões
    *   **Área central:** Tabs (ADR-1008 futuro, mas já deixamos o esqueleto)

2.  **Guardas:**
    *   `RequireAuth`
    *   `RequirePermission()`

### DoD
*   [ ] Menu monta a partir de permissions do `/me`
*   [ ] Tabs abrem/fecham telas

---

## Fase 3 — Primeira tela de ADM (piloto do grid)

1.  **Escolha ideal:** ADM Usuários
    *   Lista com filtro/paginação
    *   Edição inline (se já der) ou modal (primeiro passo)
    *   Integração com SagnusGrid (ADR-1007)

### DoD
*   [ ] Grid com paginação server-side
*   [ ] Editar 1 campo e salvar
*   [ ] Erros por campo exibidos (ADR-1010 futuro, mas já com padrão mínimo)

---

## Dependências do backend (pra não travar)

Para começar o frontend amanhã, o mínimo no gateway é:
*   `POST /adm/auth/login`
*   `GET /adm/me`

> Mesmo que refresh/logout venha depois, dá pra iniciar com sessão simples e evoluir.