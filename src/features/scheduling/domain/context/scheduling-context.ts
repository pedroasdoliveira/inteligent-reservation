import { Booking } from "@/features/booking/domain/entities/booking";
import { TimeSlot } from "@/features/booking/domain/value-objects/time-slot";

export type SchedulingOperation = 'CREATE' | 'RESCHEDULE' | 'CANCEL';

export interface SchedulingContext {
   operation: SchedulingOperation;
   providerId: string;
   slot: TimeSlot; // horario que o cliente quer agendar
   //providerSettings: ProviderSchedulingSettings;
   existingBookings: Booking[]; // Reservas existentes
   /** Excludes the booking being rescheduled from conflict checks. */
   excludeBookingId?: string; // Id de reagendamento para não conflitar com a reserva atual
   /** Reference time for cancellation window checks (defaults to now). */
   referenceDate?: Date;
}