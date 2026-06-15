# Regras de agendamento

> Fase 2 — documentação preparatória. Implementação pendente.

## Regras planejadas

### NoDuplicateSlot

Índice único `(providerId, startAt)` no banco. Não permite dois agendamentos no mesmo horário exato.

### MinIntervalBetweenBookings

Respeita `minIntervalMinutes` do `ProviderProfile` entre reservas consecutivas.

### BusinessHours

Horário comercial configurável em JSON no perfil do prestador.

### CancellationWindow

Cancelamento permitido até `cancellationHours` antes do início.

## Engine

`SchedulingRuleEngine` executará strategies em cadeia (Fase 2).
