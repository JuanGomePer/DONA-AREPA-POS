import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const hash = await bcrypt.hash("1000461132", 12);
  const user = await prisma.user.update({ where: { email: "admin" }, data: { passwordHash: hash } });
  console.log("OK:", user.email, user.role);
}

main().finally(() => prisma.$disconnect());
