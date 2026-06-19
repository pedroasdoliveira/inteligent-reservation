import { BookingStatus } from "@/features/booking/domain/value-objects/booking-status";
import { SlotConflictError } from "@/shared/domain/errors";
import type { SchedulingContext, SchedulingOperation } from "../context/scheduling-context";
import type { SchedulingRule } from "../scheduling-rules";
import { slotsOverlap } from "../utils/slot-overlap";

export class NoDuplicateSlotRule implements SchedulingRule {
   readonly name = 'NoDuplicateSlot';

   appliesTo(operation: SchedulingOperation): boolean {
      return operation === "CREATE" || operation === 'RESCHEDULE';
   }

   validate(context: SchedulingContext): void {
      const { slot, existingBookings, excludeBookingId } = context;
      
      const existingSlot = existingBookings.find(booking => booking.slot.equals(slot));

      if (existingSlot && existingSlot.id !== excludeBookingId) {
         throw new SlotConflictError(`Slot ${slot.startAt.toISOString()} - ${slot.endAt.toISOString()} is already booked`);
      }
   }
}