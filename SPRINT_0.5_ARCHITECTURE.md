# 🏗️ Sprint 0.5: Fundação de Rede e Comunicação ("Network Layer")

> **Contexto**: Implementação da camada de infraestrutura HTTP dentro da estratégia **Vertical Slice Light**.
> **Localização**: `src/shared/lib/http` (Conforme definido em ARCHITECTURE.md)

## 🎯 Objetivos Arquiteturais (Do texto original)

1.  **Padronizar o Contrato de Rede**:
    *   BaseURL, Headers, **Correlation ID**, Tempo limite (Timeout).
2.  **Padronizar Erros**:
    *   Mapear todo erro HTTP para um `AppError` previsível.
3.  **Segurança Global**:
    *   Lidar com 401 (Unauthorized) e 403 (Forbidden) de forma centralizada.
4.  **Observabilidade**:
    *   Log e Telemetria (Stub inicial para rastreabilidade futura).

---

## 📂 Estrutura de Pastas (Refinada)

Seguindo a diretriz `src/shared/lib/http`:

```text
src/
└── shared/
    ├── lib/
    │   └── http/                 # Cliente HTTP Base
    │       ├── client.ts         # Instância Axios (Singleton)
    │       ├── types.ts          # Contratos de Request/Response
    │       └── interceptors/
    │           ├── authInterceptor.ts     # Injeta Token + Correlation ID
    │           ├── errorInterceptor.ts    # Transforma erros em AppError
    │           └── loggerInterceptor.ts   # Telemetria (Stub)
    └── types/
        └── AppError.ts           # Classe de erro global
```

---

## 🛠️ Detalhamento Técnico

### 1. Cliente HTTP (`client.ts`)

*   **Lib**: Axios.
*   **Timeouts**: 30s (Fail fast).
*   **Headers Padrão**:
    *   `Content-Type: application/json`
    *   `X-Correlation-ID`: UUID gerado por request (ou propagado).

### 2. Contrato de Erro (`AppError`)

Unificar a linguagem de erro para a UI.

```typescript
export interface IAppError {
  message: string;       // "Usuário não encontrado"
  code: string;          // "USER_NOT_FOUND"
  statusCode: number;    // 404
  correlationId?: string;// Para suporte/debug
}
```

### 3. Interceptors ("O Contrato de Rede")

#### A. Auth & Metadata (`authInterceptor`)
*   Recupera token (se houver) e injeta `Authorization: Bearer ...`.
*   Gera/Injeta `X-Correlation-ID` se não existir, para rastreio nos logs do backend.

#### B. Error Handling (`errorInterceptor`)
*   **401 (Unauthorized)**: Limpa sessão local, dispara evento de logout (ou redireciona).
*   **403 (Forbidden)**: Lança `AppError` com código `FORBIDDEN`.
*   **5xx (Server Error)**: Lança `AppError` genérico "Servidor Indisponível".
*   **Timeout/Network**: Lança `AppError` "Sem conexão".

#### C. Telemetria Stub (`loggerInterceptor`)
*   **Objetivo**: Preparar terreno para ferramentas como Datadog/Sentry sem acoplar agora.
*   **Ação**: Logar no console (dev) ou silenciar (prod), mas passando por um wrapper `Logger.log(error)`.

---

## � Plano de Implementação

1.  [ ] Criar `src/shared/types/AppError.ts`.
2.  [ ] Criar estrutura `src/shared/lib/http`.
3.  [ ] Implementar `client.ts` com Axios.
4.  [ ] Criar `loggerInterceptor` (Stub).
5.  [ ] Criar `authInterceptor` (Token + CorrelationID).
6.  [ ] Criar `errorInterceptor` (Tratamento 401/403/500).
7.  [ ] **Validação**: Criar um teste simples ou chamada dummy para verificar os headers e o tratamento de erro.

---
*Baseado na decisão arquitetural de "Vertical Slice Light" e foco em governança de dependências.*
