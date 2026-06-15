import type { Booking as PrismaBooking } from "@/generated/prisma/client";
import { Booking } from "../../domain/entities/booking";
import { BookingStatus } from "../../domain/value-objects/booking-status";
import { TimeSlot } from "../../domain/value-objects/time-slot";
import type { CreateBookingData } from "../../domain/repositories/booking-repository";

export function toDomainBooking(record: PrismaBooking): Booking {
  return Booking.reconstitute({
    id: record.id,
    clientId: record.clientId,
    providerId: record.providerId,
    slot: TimeSlot.create(record.startAt, record.endAt),
    status: record.status as BookingStatus,
    expiresAt: record.expiresAt,
    notes: record.notes,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
  });
}

export function toPrismaStatus(status: BookingStatus): PrismaBooking["status"] {
  return status as PrismaBooking["status"];
}

export type { CreateBookingData };
