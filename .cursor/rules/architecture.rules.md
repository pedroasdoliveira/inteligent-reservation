# Architecture Rules

Stack:

Next.js App Router
TypeScript
GraphQL
Zustand

Estrutura:

app/
features/
shared/
server/

Features:

ai-suggestions/
booking/
schedule/
auth/
users/
notifications/

Não permitido:

- lógica no componente
- fetch direto na UI
- store gigante

Sempre:

UI
→ hook
→ service
→ graphql
→ repository

Componentes:
máximo 260 linhas