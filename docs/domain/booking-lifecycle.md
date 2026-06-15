# Ciclo de vida da reserva

## Estados

| Status | Descrição |
|--------|-----------|
| `PENDING` | Cliente solicitou; aguardando ação |
| `AWAITING_APPROVAL` | Prestador notificado |
| `CONFIRMED` | Prestador aprovou |
| `COMPLETED` | Atendimento realizado |
| `CANCELLED` | Cancelado (cliente ou prestador) |
| `EXPIRED` | Expirou sem confirmação (30 min) |

## Diagrama de transições

```mermaid
stateDiagram-v2
    [*] --> PENDING: cliente solicita
    PENDING --> AWAITING_APPROVAL: prestador notificado
    PENDING --> EXPIRED: 30min sem confirmação
    AWAITING_APPROVAL --> CONFIRMED: prestador aprova
    AWAITING_APPROVAL --> CANCELLED: prestador recusa
    CONFIRMED --> CANCELLED: cancelamento na janela
    CONFIRMED --> COMPLETED: atendimento realizado
    CANCELLED --> [*]
    EXPIRED --> [*]
    COMPLETED --> [*]
```

## Implementação

`BookingStateMachine` em `src/features/booking/domain/booking-state-machine.ts`.
