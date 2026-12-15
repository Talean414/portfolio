import "dotenv/config";
import { defineConfig } from "drizzle-kit";

function cleanDrizzleUrl(raw?: string): string {
  if (!raw) return "postgresql://postgres:postgres@127.0.0.1:5432/portfolio_db";
  const trimmed = raw.trim().replace(/^['"]|['"]$/g, "");
  try {
    const parsed = new URL(trimmed);
    parsed.searchParams.delete("channel_binding");
    return parsed.toString();
  } catch {
    return trimmed;
  }
}

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  dbCredentials: {
    url: cleanDrizzleUrl(process.env.DATABASE_URL),
  },
});
