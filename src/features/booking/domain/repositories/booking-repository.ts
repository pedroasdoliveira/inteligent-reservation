import { Booking } from "../entities/booking";

export interface CreateBookingData {
  clientId: string;
  providerId: string;
  startAt: Date;
  endAt: Date;
  notes?: string | null;
  expiresAt?: Date | null;
}

export interface IBookingRepository {
  create(data: CreateBookingData): Promise<Booking>;
  findById(id: string): Promise<Booking | null>;
}
