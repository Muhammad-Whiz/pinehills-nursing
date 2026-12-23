/**
 * Seed the CMS admin account.
 * Run: cd /home/z/my-project && bun prisma/seed-admin.ts
 */
import { PrismaClient } from "@prisma/client";
import { randomBytes, scryptSync } from "node:crypto";

const db = new PrismaClient();

function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

const ADMIN_EMAIL = "admin@pinehills.edu.pk";
const ADMIN_PASSWORD = "PineHills@2025";
const ADMIN_NAME = "Pine Hills Admin";

async function main() {
  const admin = await db.admin.upsert({
    where: { email: ADMIN_EMAIL },
    update: {
      name: ADMIN_NAME,
      role: "owner",
    },
    create: {
      email: ADMIN_EMAIL,
      name: ADMIN_NAME,
      role: "owner",
      passwordHash: hashPassword(ADMIN_PASSWORD),
    },
  });

  console.log("──────────────────────────────────────────────");
  console.log("  Pine Hills CMS — Admin seeded");
  console.log("──────────────────────────────────────────────");
  console.log(`  Email:    ${admin.email}`);
  console.log(`  Password: ${ADMIN_PASSWORD}`);
  console.log(`  Role:     ${admin.role}`);
  console.log("──────────────────────────────────────────────");
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
