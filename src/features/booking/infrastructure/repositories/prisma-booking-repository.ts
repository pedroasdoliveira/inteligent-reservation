import { prisma } from "@/shared/infrastructure/prisma";
import type { Booking } from "../../domain/entities/booking";
import type {
  CreateBookingData,
  IBookingRepository,
} from "../../domain/repositories/booking-repository";
import { BookingStatus } from "../../domain/value-objects/booking-status";
import { toDomainBooking } from "../mappers/booking-mapper";

export class PrismaBookingRepository implements IBookingRepository {
  async create(data: CreateBookingData): Promise<Booking> {
    const record = await prisma.booking.create({
      data: {
        clientId: data.clientId,
        providerId: data.providerId,
        startAt: data.startAt,
        endAt: data.endAt,
        status: BookingStatus.PENDING,
        expiresAt: data.expiresAt ?? null,
        notes: data.notes ?? null,
      },
    });

    return toDomainBooking(record);
  }

  async findById(id: string): Promise<Booking | null> {
    const record = await prisma.booking.findUnique({ where: { id } });
    return record ? toDomainBooking(record) : null;
  }
}
