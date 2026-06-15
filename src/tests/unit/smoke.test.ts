import { TimeSlot } from "@/features/booking/domain/value-objects/time-slot";
import { ValidationError } from "@/shared/domain/errors";

describe("TimeSlot", () => {
  it("creates a valid time slot", () => {
    const start = new Date("2026-06-20T10:00:00.000Z");
    const end = new Date("2026-06-20T11:00:00.000Z");
    const slot = TimeSlot.create(start, end);

    expect(slot.durationMinutes).toBe(60);
    expect(slot.startAt).toEqual(start);
    expect(slot.endAt).toEqual(end);
  });

  it("rejects endAt before or equal to startAt", () => {
    const start = new Date("2026-06-20T11:00:00.000Z");
    const end = new Date("2026-06-20T10:00:00.000Z");

    expect(() => TimeSlot.create(start, end)).toThrow(ValidationError);
  });
});

describe("Health check", () => {
  it("confirms test environment is configured", () => {
    expect(process.env.NODE_ENV).toBeDefined();
  });
});
