import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import bcrypt from "bcryptjs";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});
const prisma = new PrismaClient({ adapter });

async function main() {
  const passwordHash = await bcrypt.hash("password123", 10);

  const client = await prisma.user.upsert({
    where: { email: "cliente@example.com" },
    update: {},
    create: {
      email: "cliente@example.com",
      passwordHash,
      role: "CLIENT",
    },
  });

  const providerUser = await prisma.user.upsert({
    where: { email: "prestador@example.com" },
    update: {},
    create: {
      email: "prestador@example.com",
      passwordHash,
      role: "PROVIDER",
      providerProfile: {
        create: {
          businessName: "Clínica Exemplo",
          minIntervalMinutes: 15,
          cancellationHours: 24,
          businessHours: {
            monday: { open: "09:00", close: "18:00" },
            tuesday: { open: "09:00", close: "18:00" },
            wednesday: { open: "09:00", close: "18:00" },
            thursday: { open: "09:00", close: "18:00" },
            friday: { open: "09:00", close: "18:00" },
          },
        },
      },
    },
  });

  await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: {
      email: "admin@example.com",
      passwordHash,
      role: "ADMIN",
    },
  });

  console.log("Seed completed:", {
    clientId: client.id,
    providerId: providerUser.id,
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
