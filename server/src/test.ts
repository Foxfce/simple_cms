import { PrismaClient } from "./generated/client";
import dotenv from "dotenv";

dotenv.config(); // load .env

const prisma = new PrismaClient();

async function main() {
  await prisma.$connect();
  console.log("✅ Connected to Postgres successfully!");
}

main().catch((e) => {
  console.error("❌ Prisma failed:", e);
});