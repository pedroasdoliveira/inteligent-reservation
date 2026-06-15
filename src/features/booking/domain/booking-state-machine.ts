import { InvalidStatusTransitionError } from "@/shared/domain/errors";
import { BookingStatus } from "./value-objects/booking-status";

const VALID_TRANSITIONS: Record<BookingStatus, BookingStatus[]> = {
  [BookingStatus.PENDING]: [
    BookingStatus.AWAITING_APPROVAL,
    BookingStatus.EXPIRED,
  ],
  [BookingStatus.AWAITING_APPROVAL]: [
    BookingStatus.CONFIRMED,
    BookingStatus.CANCELLED,
  ],
  [BookingStatus.CONFIRMED]: [
    BookingStatus.CANCELLED,
    BookingStatus.COMPLETED,
  ],
  [BookingStatus.COMPLETED]: [],
  [BookingStatus.CANCELLED]: [],
  [BookingStatus.EXPIRED]: [],
};

export class BookingStateMachine {
  canTransition(from: BookingStatus, to: BookingStatus): boolean {
    return VALID_TRANSITIONS[from].includes(to);
  }

  transition(from: BookingStatus, to: BookingStatus): BookingStatus {
    if (!this.canTransition(from, to)) {
      throw new InvalidStatusTransitionError(from, to);
    }
    return to;
  }

  getValidTransitions(from: BookingStatus): BookingStatus[] {
    return [...VALID_TRANSITIONS[from]];
  }
}
