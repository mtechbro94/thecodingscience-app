// Switches prisma/schema.prisma from SQLite (local dev) to PostgreSQL.
// Run in production builds before `prisma generate` / `prisma migrate deploy`.
import { readFileSync, writeFileSync } from "node:fs";

const path = new URL("../prisma/schema.prisma", import.meta.url);
const src = readFileSync(path, "utf8");
const out = src.replace(/provider\s*=\s*"sqlite"/, 'provider = "postgresql"');
if (out !== src) {
  writeFileSync(path, out);
  console.log("prisma: datasource provider set to postgresql");
} else {
  console.log("prisma: datasource already postgresql");
}
