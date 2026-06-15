# Roadmap de fases

| Fase | Status | Entrega |
|------|--------|---------|
| 0 | ✅ | Fundação: Next.js, Docker, Prisma, Jest, Playwright, docs |
| 1 | ✅ | Domínio Booking, state machine, CreateBooking, GraphQL básico |
| 2 | 🔲 | Regras de negócio (Strategy Pattern) |
| 3 | 🔲 | Auth NextAuth + papéis |
| 4 | 🔲 | Aprovação, expiração, notificações |
| 5 | 🔲 | Frontend (agenda, fluxos por papel) |
| 6 | 🔲 | GraphQL maduro + contract tests |
| 7 | 🔲 | IA: sugestão de horários |
| 8 | 🔲 | Observabilidade e auditoria |
| 9 | 🔲 | Pagamento mock e hardening E2E |

## Critérios de done — Fase 0

- [x] `docker compose up` funciona
- [x] `npm run dev` funciona
- [x] `npm test` funciona
- [x] `npx prisma migrate dev` funciona
- [x] Estrutura `src/features/*` e `docs/` criadas

## Critérios de done — Fase 1

- [x] Testes da state machine
- [x] Testes do use case `CreateBooking`
- [x] `createBooking` mutation + `booking(id)` query
- [x] Zod schemas para input
