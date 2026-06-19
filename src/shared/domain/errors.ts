export abstract class DomainError extends Error {
  abstract readonly code: string;

  constructor(message: string) {
    super(message);
    this.name = this.constructor.name;
  }
}

export class InvalidStatusTransitionError extends DomainError {
  readonly code = "INVALID_STATUS_TRANSITION";

  constructor(from: string, to: string) {
    super(`Cannot transition booking from ${from} to ${to}`);
  }
}

export class BookingNotFoundError extends DomainError {
  readonly code = "BOOKING_NOT_FOUND";

  constructor(id: string) {
    super(`Booking not found: ${id}`);
  }
}

export class ValidationError extends DomainError {
  readonly code = "VALIDATION_ERROR";

  constructor(message: string) {
    super(message);
  }
}

export class SlotConflictError extends DomainError {
  readonly code = "SLOT_CONFLICT_ERROR";

  constructor(message: string) {
    super(`The requested time slot conflicts with an existing booking: ${message}`);
  }
}