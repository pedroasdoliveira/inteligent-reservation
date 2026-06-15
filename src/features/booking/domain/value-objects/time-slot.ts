import { ValidationError } from "@/shared/domain/errors";

export class TimeSlot {
  readonly startAt: Date;
  readonly endAt: Date;

  private constructor(startAt: Date, endAt: Date) {
    this.startAt = startAt;
    this.endAt = endAt;
  }

  static create(startAt: Date, endAt: Date): TimeSlot {
    if (endAt <= startAt) {
      throw new ValidationError("endAt must be after startAt");
    }
    return new TimeSlot(new Date(startAt), new Date(endAt));
  }

  get durationMinutes(): number {
    return Math.round(
      (this.endAt.getTime() - this.startAt.getTime()) / (1000 * 60),
    );
  }

  equals(other: TimeSlot): boolean {
    return (
      this.startAt.getTime() === other.startAt.getTime() &&
      this.endAt.getTime() === other.endAt.getTime()
    );
  }
}
