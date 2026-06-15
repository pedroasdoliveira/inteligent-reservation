import { DomainError } from "@/shared/domain/errors";
import { CreateBookingUseCase } from "../../application/create-booking.use-case";
import { GetBookingUseCase } from "../../application/get-booking.use-case";
import { Booking } from "../../domain/entities/booking";
import { PrismaBookingRepository } from "../../infrastructure/repositories/prisma-booking-repository";
import { parseCreateBookingInput } from "../schemas/create-booking.schema";

const bookingRepository = new PrismaBookingRepository();
const createBookingUseCase = new CreateBookingUseCase(bookingRepository);
const getBookingUseCase = new GetBookingUseCase(bookingRepository);

function serializeBooking(booking: Booking) {
  return {
    id: booking.id,
    clientId: booking.clientId,
    providerId: booking.providerId,
    startAt: booking.slot.startAt.toISOString(),
    endAt: booking.slot.endAt.toISOString(),
    slot: {
      startAt: booking.slot.startAt.toISOString(),
      endAt: booking.slot.endAt.toISOString(),
      durationMinutes: booking.slot.durationMinutes,
    },
    status: booking.status,
    expiresAt: booking.expiresAt?.toISOString() ?? null,
    notes: booking.notes,
    createdAt: booking.createdAt.toISOString(),
    updatedAt: booking.updatedAt.toISOString(),
  };
}

export const resolvers = {
  Query: {
    health: () => "ok",
    booking: async (_: unknown, args: { id: string }) => {
      try {
        const booking = await getBookingUseCase.execute(args.id);
        return serializeBooking(booking);
      } catch (error) {
        if (error instanceof DomainError && error.code === "BOOKING_NOT_FOUND") {
          return null;
        }
        throw error;
      }
    },
  },
  Mutation: {
    createBooking: async (_: unknown, args: { input: unknown }) => {
      const input = parseCreateBookingInput(args.input);
      const booking = await createBookingUseCase.execute(input);
      return serializeBooking(booking);
    },
  },
};
