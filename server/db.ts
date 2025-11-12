import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import * as schema from "@shared/schema";

neonConfig.webSocketConstructor = ws;

const databaseUrl = process.env.DATABASE_URL?.trim();

if (!databaseUrl || databaseUrl.length === 0) {
  console.warn("⚠️  DATABASE_URL not set or empty. Please check Replit Secrets or Database configuration.");
  console.warn("⚠️  The database was provisioned but environment variables may need a workspace restart.");
  console.warn("⚠️  Please reload your Replit workspace to load the database credentials.");
  throw new Error(
    "DATABASE_URL must be set. Did you forget to provision a database? If you just provisioned it, please reload your Replit workspace.",
  );
}

export const pool = new Pool({ connectionString: databaseUrl });
export const db = drizzle({ client: pool, schema });
