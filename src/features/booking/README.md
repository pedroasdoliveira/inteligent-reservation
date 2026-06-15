# Booking

Núcleo do agendamento: entidades, state machine, use cases e GraphQL.

## Estrutura

- `domain/` — `Booking`, `TimeSlot`, `BookingStatus`, `BookingStateMachine`, `IBookingRepository`
- `application/` — `CreateBookingUseCase`, `GetBookingUseCase`
- `infrastructure/` — `PrismaBookingRepository`, mappers
- `presentation/` — GraphQL schema/resolvers, Zod schemas
