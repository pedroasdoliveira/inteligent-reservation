import { BookingNotFoundError } from "@/shared/domain/errors";
import { Booking } from "../domain/entities/booking";
import type { IBookingRepository } from "../domain/repositories/booking-repository";

export class GetBookingUseCase {
  constructor(private readonly bookingRepository: IBookingRepository) {}

  async execute(id: string): Promise<Booking> {
    const booking = await this.bookingRepository.findById(id);
    if (!booking) {
      throw new BookingNotFoundError(id);
    }
    return booking;
  }
}
