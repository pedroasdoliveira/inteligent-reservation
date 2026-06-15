# Product Rules

Projeto:
Sistema de Reservas.

Objetivo:
Permitir agendamentos rápidos e sem conflitos.

Usuários:
- Guest
- Customer
- Admin

Princípios:

- Nunca permitir horário duplicado
- Mostrar horários disponíveis primeiro
- Tempo de resposta < 2s
- Não perder estado após refresh

Estados:

draft
pending
confirmed
cancelled
completed

Restrições:

- Cancelamento até 24h
- Reserva expira em 30min
- Bloquear conflitos