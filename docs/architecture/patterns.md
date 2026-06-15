# Padrões de design

## State Machine — BookingStatus

Controla transições válidas entre estados da reserva. Transições inválidas lançam `InvalidStatusTransitionError`.

Ver [booking-lifecycle.md](../domain/booking-lifecycle.md).

## Strategy — SchedulingRule (Fase 2)

Interface plugável para regras: `NoDuplicateSlot`, `MinInterval`, `BusinessHours`, `CancellationWindow`.

## Factory — NotificationFactory (Fase 4)

`NotificationFactory.create(type, payload)` retorna implementação por tipo.

## Repository

`IBookingRepository` define contrato no domínio; `PrismaBookingRepository` implementa na infraestrutura.

## Compound Components (Fase 5)

`<BookingCalendar>`, `<BookingCalendar.Header>`, `<BookingCalendar.SlotGrid>` para UI de agenda reutilizável.

## Render Props (Fase 5)

`<AvailabilityPicker renderSlot={...}>` separa lógica de disponibilidade da renderização.
