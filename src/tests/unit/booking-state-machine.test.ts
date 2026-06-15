import { BookingStateMachine } from "@/features/booking/domain/booking-state-machine";
import { BookingStatus } from "@/features/booking/domain/value-objects/booking-status";
import { InvalidStatusTransitionError } from "@/shared/domain/errors";

describe("BookingStateMachine", () => {
  const machine = new BookingStateMachine();

  it("allows PENDING → AWAITING_APPROVAL", () => {
    expect(
      machine.transition(
        BookingStatus.PENDING,
        BookingStatus.AWAITING_APPROVAL,
      ),
    ).toBe(BookingStatus.AWAITING_APPROVAL);
  });

  it("allows PENDING → EXPIRED", () => {
    expect(
      machine.transition(BookingStatus.PENDING, BookingStatus.EXPIRED),
    ).toBe(BookingStatus.EXPIRED);
  });

  it("allows AWAITING_APPROVAL → CONFIRMED", () => {
    expect(
      machine.transition(
        BookingStatus.AWAITING_APPROVAL,
        BookingStatus.CONFIRMED,
      ),
    ).toBe(BookingStatus.CONFIRMED);
  });

  it("allows AWAITING_APPROVAL → CANCELLED", () => {
    expect(
      machine.transition(
        BookingStatus.AWAITING_APPROVAL,
        BookingStatus.CANCELLED,
      ),
    ).toBe(BookingStatus.CANCELLED);
  });

  it("allows CONFIRMED → COMPLETED", () => {
    expect(
      machine.transition(BookingStatus.CONFIRMED, BookingStatus.COMPLETED),
    ).toBe(BookingStatus.COMPLETED);
  });

  it("allows CONFIRMED → CANCELLED", () => {
    expect(
      machine.transition(BookingStatus.CONFIRMED, BookingStatus.CANCELLED),
    ).toBe(BookingStatus.CANCELLED);
  });

  it("rejects PENDING → CONFIRMED", () => {
    expect(() =>
      machine.transition(BookingStatus.PENDING, BookingStatus.CONFIRMED),
    ).toThrow(InvalidStatusTransitionError);
  });

  it("rejects COMPLETED → any transition", () => {
    expect(machine.getValidTransitions(BookingStatus.COMPLETED)).toEqual([]);
    expect(() =>
      machine.transition(BookingStatus.COMPLETED, BookingStatus.CANCELLED),
    ).toThrow(InvalidStatusTransitionError);
  });

  it("rejects CANCELLED → any transition", () => {
    expect(machine.getValidTransitions(BookingStatus.CANCELLED)).toEqual([]);
  });

  it("rejects EXPIRED → any transition", () => {
    expect(machine.getValidTransitions(BookingStatus.EXPIRED)).toEqual([]);
  });
});
