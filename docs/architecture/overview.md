# Visão geral da arquitetura

## Camadas

```mermaid
flowchart TB
    subgraph presentation [Presentation]
        UI[React Components]
        GQL[GraphQL Resolvers]
    end
    subgraph application [Application]
        UC[Use Cases]
    end
    subgraph domain [Domain]
        ENT[Entities / VOs]
        SM[State Machine]
        IF[Repository Interfaces]
    end
    subgraph infrastructure [Infrastructure]
        REPO[Prisma Repositories]
        DB[(PostgreSQL)]
    end

    UI --> GQL
    GQL --> UC
    UC --> ENT
    UC --> SM
    UC --> IF
    REPO -.->|implements| IF
    REPO --> DB
```

## Regra de dependência

`presentation → application → domain ← infrastructure`

A infraestrutura implementa interfaces definidas no domínio. Use cases não importam Prisma diretamente.

## Padrões aplicados

| Padrão | Uso |
|--------|-----|
| State Machine | Ciclo de vida `BookingStatus` |
| Strategy | Regras de agendamento (Fase 2) |
| Factory | Notificações (Fase 4) |
| Repository | Persistência de entidades |
| Compound Components | UI de calendário (Fase 5) |

## API

GraphQL Yoga exposto em `src/app/api/graphql/route.ts`. Resolvers delegam para use cases — sem lógica de negócio nos resolvers.
