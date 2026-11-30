import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.user.deleteMany();
  await prisma.userPreference.deleteMany();

  const users = await prisma.$transaction([
    prisma.user.create({
      data: {
        name: "Valeria",
        email: "valeria@test.com",
        age: 22,
        userPreference: {
          create: {
            emailUpdates: true,
          },
        },
      },
      include: { userPreference: true },
    }),
    prisma.user.create({
      data: {
        name: "Melissa",
        email: "melissa@test.com",
        age: 21,
        userPreference: {
          create: {
            emailUpdates: true,
          },
        },
      },
      include: { userPreference: true },
    }),
  ]);

  console.log(users);
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
