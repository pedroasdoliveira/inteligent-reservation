import { CreateBookingUseCase } from "@/features/booking/application/create-booking.use-case";
import { Booking } from "@/features/booking/domain/entities/booking";
import type {
  CreateBookingData,
  IBookingRepository,
} from "@/features/booking/domain/repositories/booking-repository";
import { BookingStatus } from "@/features/booking/domain/value-objects/booking-status";
import { TimeSlot } from "@/features/booking/domain/value-objects/time-slot";

class InMemoryBookingRepository implements IBookingRepository {
  private bookings: Booking[] = [];

  async create(data: CreateBookingData): Promise<Booking> {
    const booking = Booking.create({
      id: `booking-${this.bookings.length + 1}`,
      clientId: data.clientId,
      providerId: data.providerId,
      slot: TimeSlot.create(data.startAt, data.endAt),
      expiresAt: data.expiresAt,
      notes: data.notes,
    });
    this.bookings.push(booking);
    return booking;
  }

  async findById(id: string): Promise<Booking | null> {
    return this.bookings.find((b) => b.id === id) ?? null;
  }
}

describe("CreateBookingUseCase", () => {
  const repository = new InMemoryBookingRepository();
  const useCase = new CreateBookingUseCase(repository);

  const startAt = new Date("2026-06-20T10:00:00.000Z");
  const endAt = new Date("2026-06-20T11:00:00.000Z");

  it("creates a booking with PENDING status", async () => {
    const booking = await useCase.execute({
      clientId: "client-1",
      providerId: "provider-1",
      startAt,
      endAt,
      notes: "First visit",
    });

    expect(booking.status).toBe(BookingStatus.PENDING);
    expect(booking.clientId).toBe("client-1");
    expect(booking.providerId).toBe("provider-1");
    expect(booking.slot.startAt).toEqual(startAt);
    expect(booking.slot.endAt).toEqual(endAt);
    expect(booking.notes).toBe("First visit");
  });

  it("sets expiresAt to approximately 30 minutes from now", async () => {
    const before = Date.now();
    const booking = await useCase.execute({
      clientId: "client-2",
      providerId: "provider-1",
      startAt: new Date("2026-06-21T10:00:00.000Z"),
      endAt: new Date("2026-06-21T11:00:00.000Z"),
    });
    const after = Date.now();

    expect(booking.expiresAt).not.toBeNull();
    const expiresMs = booking.expiresAt!.getTime();
    expect(expiresMs).toBeGreaterThanOrEqual(before + 29 * 60 * 1000);
    expect(expiresMs).toBeLessThanOrEqual(after + 31 * 60 * 1000);
  });
});
