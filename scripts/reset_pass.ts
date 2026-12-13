import { prisma } from "../src/lib/db/prisma";
import bcrypt from "bcryptjs";

async function main() {
  const email = "rahulchourasia75@gmail.com";
  const newPassword = "123456";

  if (!email || !newPassword) {
    throw new Error("Email and password are required.");
  }
  const passwordHash = await bcrypt.hash(newPassword, 12);

  const user = await prisma.user.update({
    where: { email },
    data: { passwordHash },
  });

  console.log("Password reset successful for:", user.email);
}

main()
  .catch((error) => {
    console.error("Password reset failed:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
