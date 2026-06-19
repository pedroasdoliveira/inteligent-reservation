import { TimeSlot } from "@/features/booking/domain/value-objects/time-slot";

export function slotsOverlap(slot1: TimeSlot, slot2: TimeSlot): boolean {
  return slot1.startAt < slot2.endAt && slot1.endAt > slot2.startAt;
}