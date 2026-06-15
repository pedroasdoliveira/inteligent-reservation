# Pagamento mock

> Fase 9 — implementação pendente.

Reservas `PENDING` expiram em **30 minutos** (`expiresAt = createdAt + 30min`).

Fase 9 adicionará status intermediário `AWAITING_PAYMENT` com botão "Simular pagamento".

Na Fase 1, `expiresAt` já é definido na criação da reserva.
