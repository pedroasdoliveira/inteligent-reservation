import { BookingStatus } from "../value-objects/booking-status";
import { TimeSlot } from "../value-objects/time-slot";

export interface BookingProps {
  id: string;
  clientId: string;
  providerId: string;
  slot: TimeSlot;
  status: BookingStatus;
  expiresAt: Date | null;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export class Booking {
  private props: BookingProps;

  private constructor(props: BookingProps) {
    this.props = props;
  }

  static create(input: {
    id: string;
    clientId: string;
    providerId: string;
    slot: TimeSlot;
    expiresAt?: Date | null;
    notes?: string | null;
  }): Booking {
    const now = new Date();
    return new Booking({
      id: input.id,
      clientId: input.clientId,
      providerId: input.providerId,
      slot: input.slot,
      status: BookingStatus.PENDING,
      expiresAt: input.expiresAt ?? null,
      notes: input.notes ?? null,
      createdAt: now,
      updatedAt: now,
    });
  }

  static reconstitute(props: BookingProps): Booking {
    return new Booking(props);
  }

  get id(): string {
    return this.props.id;
  }

  get clientId(): string {
    return this.props.clientId;
  }

  get providerId(): string {
    return this.props.providerId;
  }

  get slot(): TimeSlot {
    return this.props.slot;
  }

  get status(): BookingStatus {
    return this.props.status;
  }

  get expiresAt(): Date | null {
    return this.props.expiresAt;
  }

  get notes(): string | null {
    return this.props.notes;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  transitionTo(newStatus: BookingStatus): Booking {
    return new Booking({
      ...this.props,
      status: newStatus,
      updatedAt: new Date(),
    });
  }
}
