import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { PrismaBookingRepository } from "@/features/booking/infrastructure/repositories/prisma-booking-repository";
import { BookingStatus } from "@/features/booking/domain/value-objects/booking-status";
import { prisma } from "@/shared/infrastructure/prisma";
import bcrypt from "bcryptjs";

describe("PrismaBookingRepository (integration)", () => {
  const repository = new PrismaBookingRepository();
  let clientId: string;
  let providerId: string;

  before(async () => {
    const passwordHash = await bcrypt.hash("test", 10);
    const client = await prisma.user.create({
      data: {
        email: `client-int-${Date.now()}@test.com`,
        passwordHash,
        role: "CLIENT",
      },
    });
    const provider = await prisma.user.create({
      data: {
        email: `provider-int-${Date.now()}@test.com`,
        passwordHash,
        role: "PROVIDER",
      },
    });
    clientId = client.id;
    providerId = provider.id;
  });

  after(async () => {
    await prisma.booking.deleteMany({
      where: { OR: [{ clientId }, { providerId }] },
    });
    await prisma.user.deleteMany({
      where: { id: { in: [clientId, providerId] } },
    });
    await prisma.$disconnect();
  });

  it("persists and retrieves a booking", async () => {
    const startAt = new Date("2026-07-01T14:00:00.000Z");
    const endAt = new Date("2026-07-01T15:00:00.000Z");

    const created = await repository.create({
      clientId,
      providerId,
      startAt,
      endAt,
      notes: "Integration test",
      expiresAt: new Date(Date.now() + 30 * 60 * 1000),
    });

    assert.equal(created.status, BookingStatus.PENDING);
    assert.equal(created.notes, "Integration test");

    const found = await repository.findById(created.id);
    assert.ok(found);
    assert.equal(found!.id, created.id);
    assert.equal(found!.slot.startAt.getTime(), startAt.getTime());
  });
});
