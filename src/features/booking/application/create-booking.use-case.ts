import { Booking } from "../domain/entities/booking";
import type { IBookingRepository } from "../domain/repositories/booking-repository";
import { TimeSlot } from "../domain/value-objects/time-slot";
import type { CreateBookingInput } from "../presentation/schemas/create-booking.schema";

const PENDING_EXPIRY_MINUTES = 30;

export class CreateBookingUseCase {
  constructor(private readonly bookingRepository: IBookingRepository) {}

  async execute(input: CreateBookingInput): Promise<Booking> {
    const slot = TimeSlot.create(input.startAt, input.endAt);
    const expiresAt = new Date(Date.now() + PENDING_EXPIRY_MINUTES * 60 * 1000);

    return this.bookingRepository.create({
      clientId: input.clientId,
      providerId: input.providerId,
      startAt: slot.startAt,
      endAt: slot.endAt,
      notes: input.notes,
      expiresAt,
    });
  }
}
