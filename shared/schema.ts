import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const healthData = pgTable("health_data", {
  id: serial("id").primaryKey(),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
  heartRate: integer("heart_rate").notNull(),
  riskLevel: text("risk_level", { enum: ["NORMAL", "HIGH", "CRITICAL"] }).notNull().default("NORMAL"),
  txId: text("tx_id"),
  patientName: text("patient_name"),
  location: text("location"),
});

export const insertHealthDataSchema = createInsertSchema(healthData).omit({
  id: true,
  timestamp: true,
});

export type InsertHealthData = z.infer<typeof insertHealthDataSchema>;
export type HealthData = typeof healthData.$inferSelect;

export const emergencies = pgTable("emergencies", {
  id: serial("id").primaryKey(),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
  heartRate: integer("heart_rate").notNull(),
  riskLevel: text("risk_level", { enum: ["HIGH", "CRITICAL"] }).notNull(),
  txId: text("tx_id"),
  explorerUrl: text("explorer_url"),
  patientName: text("patient_name"),
  location: text("location"),
  notes: text("notes"),
});

export const insertEmergencySchema = createInsertSchema(emergencies).omit({
  id: true,
  timestamp: true,
});

export type InsertEmergency = z.infer<typeof insertEmergencySchema>;
export type Emergency = typeof emergencies.$inferSelect;
