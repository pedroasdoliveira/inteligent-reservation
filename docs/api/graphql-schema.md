# API GraphQL

Endpoint: `POST /api/graphql`

## Queries

### health

```graphql
query {
  health
}
```

Resposta: `"ok"`

### booking

```graphql
query GetBooking($id: ID!) {
  booking(id: $id) {
    id
    clientId
    providerId
    startAt
    endAt
    status
    expiresAt
    notes
    slot {
      durationMinutes
    }
  }
}
```

## Mutations

### createBooking

```graphql
mutation CreateBooking($input: CreateBookingInput!) {
  createBooking(input: $input) {
    id
    status
    startAt
    endAt
    expiresAt
  }
}
```

Variáveis de exemplo:

```json
{
  "input": {
    "clientId": "clxxx",
    "providerId": "clyyy",
    "startAt": "2026-06-20T10:00:00.000Z",
    "endAt": "2026-06-20T11:00:00.000Z",
    "notes": "Consulta inicial"
  }
}
```

Validação de input via Zod em `create-booking.schema.ts`.
