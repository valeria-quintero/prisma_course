import { PrismaClient } from "@prisma/client/extension";
const prisma = new PrismaClient();

async function main() {
  const user = prisma.user.create({ data: { name: "Val" } });
  console.log(user);
}

main()
  .catch((e) => {
    console.error(e.message);
  })
  .finally(async () => {
    await prisma.$disconnect;
  });
