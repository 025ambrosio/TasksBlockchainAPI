import {
  type User,
  type InsertUser,
  type HealthData,
  type InsertHealthData,
  type Emergency,
  type InsertEmergency,
  users,
  healthData,
  emergencies,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createHealthData(data: InsertHealthData): Promise<HealthData>;
  getAllHealthData(): Promise<HealthData[]>;
  getLatestHealthData(): Promise<HealthData | undefined>;
  
  createEmergency(data: InsertEmergency): Promise<Emergency>;
  getAllEmergencies(): Promise<Emergency[]>;
  getEmergencyById(id: number): Promise<Emergency | undefined>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async createHealthData(data: InsertHealthData): Promise<HealthData> {
    const [record] = await db
      .insert(healthData)
      .values(data)
      .returning();
    return record;
  }

  async getAllHealthData(): Promise<HealthData[]> {
    return await db.select().from(healthData).orderBy(desc(healthData.timestamp)).limit(100);
  }

  async getLatestHealthData(): Promise<HealthData | undefined> {
    const [record] = await db.select().from(healthData).orderBy(desc(healthData.timestamp)).limit(1);
    return record || undefined;
  }

  async createEmergency(data: InsertEmergency): Promise<Emergency> {
    const [emergency] = await db
      .insert(emergencies)
      .values(data)
      .returning();
    return emergency;
  }

  async getAllEmergencies(): Promise<Emergency[]> {
    return await db.select().from(emergencies).orderBy(desc(emergencies.timestamp)).limit(50);
  }

  async getEmergencyById(id: number): Promise<Emergency | undefined> {
    const [emergency] = await db.select().from(emergencies).where(eq(emergencies.id, id));
    return emergency || undefined;
  }
}

export const storage = new DatabaseStorage();
