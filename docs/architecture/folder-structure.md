# Estrutura de pastas

```text
src/
├── app/                       # Next.js App Router
│   └── api/
│       └── graphql/route.ts
├── features/
│   ├── booking/               # Núcleo do agendamento
│   │   ├── domain/
│   │   ├── application/
│   │   ├── infrastructure/
│   │   └── presentation/
│   ├── scheduling/
│   ├── notifications/
│   ├── users/
│   ├── ai-suggestions/
│   └── audit/
├── shared/
│   ├── domain/                # Erros de domínio
│   ├── infrastructure/        # Prisma client
│   └── ui/                    # Design system
└── tests/
    ├── unit/
    ├── integration/
    ├── contract/
    └── e2e/
```

Cada feature segue a mesma divisão interna: `domain`, `application`, `infrastructure`, `presentation`.
