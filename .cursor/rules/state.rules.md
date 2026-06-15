# Zustand Rules

Separar:

bookingStore
authStore
uiStore

Nunca:

store global única

Sempre:

selectors

Exemplo:

useBookingStore(
 state=>state.selectedTime
)

Persistência:
somente sessão