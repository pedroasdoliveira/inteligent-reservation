# Sistema de Reservas Inteligentes

Sistema de agendamento com regras de negócio configuráveis, fluxo de aprovação e sugestões inteligentes de horários.

## Stack

- **Next.js 15+** (App Router) + TypeScript
- **GraphQL** (GraphQL Yoga)
- **PostgreSQL** + Prisma ORM
- **Shadcn/ui** + Styled Components
- **Zustand** (estado cliente)
- **Jest** + Playwright (testes)

## Pré-requisitos

- Node.js 20+
- Docker e Docker Compose

## Setup

```bash
# Instalar dependências
npm install

# Subir PostgreSQL (porta 5433 no host — 5432 pode estar em uso)
docker compose up -d

# Aplicar migrations
npx prisma migrate dev

# Gerar Prisma Client
npx prisma generate

# Desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000). GraphQL em [http://localhost:3000/api/graphql](http://localhost:3000/api/graphql).

## Testes

```bash
npm test              # Jest (unit + integration)
npm run test:e2e      # Playwright
```

## Estrutura

```
src/
├── app/              # Rotas Next.js
├── features/         # Módulos por domínio (Clean Architecture leve)
├── shared/           # Infraestrutura e UI compartilhados
└── tests/            # Testes unitários, integração e E2E
docs/                 # Documentação do projeto
```

## Documentação

- [Arquitetura](architecture/overview.md)
- [Ciclo de vida da reserva](domain/booking-lifecycle.md)
- [Regras de agendamento](business-rules/scheduling-rules.md)
- [API GraphQL](api/graphql-schema.md)
- [Roadmap](phases/roadmap.md)
