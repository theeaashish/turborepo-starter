import { prisma } from "../src";

try {
  await prisma.user.count();
  console.log("PostgreSQL smoke check passed.");
} finally {
  await prisma.$disconnect();
}
