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

class MemStorage implements IStorage {
  private users: User[] = [];
  private healthDataStore: HealthData[] = [];
  private emergenciesStore: Emergency[] = [];
  private userIdCounter = 0;
  private healthIdCounter = 0;
  private emergencyIdCounter = 0;

  async getUser(id: string): Promise<User | undefined> {
    return this.users.find(u => u.id === id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return this.users.find(u => u.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const user: User = {
      id: `user_${this.userIdCounter++}`,
      username: insertUser.username,
      password: insertUser.password,
    };
    this.users.push(user);
    return user;
  }

  async createHealthData(data: InsertHealthData): Promise<HealthData> {
    const record: HealthData = {
      id: this.healthIdCounter++,
      timestamp: new Date(),
      heartRate: data.heartRate,
      riskLevel: data.riskLevel || "NORMAL",
      txId: data.txId || null,
      patientName: data.patientName || null,
      location: data.location || null,
    };
    this.healthDataStore.unshift(record);
    if (this.healthDataStore.length > 100) {
      this.healthDataStore = this.healthDataStore.slice(0, 100);
    }
    return record;
  }

  async getAllHealthData(): Promise<HealthData[]> {
    return this.healthDataStore.slice(0, 100);
  }

  async getLatestHealthData(): Promise<HealthData | undefined> {
    return this.healthDataStore[0];
  }

  async createEmergency(data: InsertEmergency): Promise<Emergency> {
    const emergency: Emergency = {
      id: this.emergencyIdCounter++,
      timestamp: new Date(),
      heartRate: data.heartRate,
      riskLevel: data.riskLevel,
      txId: data.txId || null,
      explorerUrl: data.explorerUrl || null,
      patientName: data.patientName || null,
      location: data.location || null,
      notes: data.notes || null,
    };
    this.emergenciesStore.unshift(emergency);
    if (this.emergenciesStore.length > 50) {
      this.emergenciesStore = this.emergenciesStore.slice(0, 50);
    }
    return emergency;
  }

  async getAllEmergencies(): Promise<Emergency[]> {
    return this.emergenciesStore.slice(0, 50);
  }

  async getEmergencyById(id: number): Promise<Emergency | undefined> {
    return this.emergenciesStore.find(e => e.id === id);
  }
}

export class DatabaseStorage implements IStorage {
  private db: any;

  constructor() {
    try {
      const dbModule = require("./db");
      this.db = dbModule.db;
    } catch (error) {
      console.error("Failed to load database module:", error);
      throw error;
    }
  }

  async getUser(id: string): Promise<User | undefined> {
    const [user] = await this.db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await this.db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await this.db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async createHealthData(data: InsertHealthData): Promise<HealthData> {
    const [record] = await this.db
      .insert(healthData)
      .values(data)
      .returning();
    return record;
  }

  async getAllHealthData(): Promise<HealthData[]> {
    return await this.db.select().from(healthData).orderBy(desc(healthData.timestamp)).limit(100);
  }

  async getLatestHealthData(): Promise<HealthData | undefined> {
    const [record] = await this.db.select().from(healthData).orderBy(desc(healthData.timestamp)).limit(1);
    return record || undefined;
  }

  async createEmergency(data: InsertEmergency): Promise<Emergency> {
    const [emergency] = await this.db
      .insert(emergencies)
      .values(data)
      .returning();
    return emergency;
  }

  async getAllEmergencies(): Promise<Emergency[]> {
    return await this.db.select().from(emergencies).orderBy(desc(emergencies.timestamp)).limit(50);
  }

  async getEmergencyById(id: number): Promise<Emergency | undefined> {
    const [emergency] = await this.db.select().from(emergencies).where(eq(emergencies.id, id));
    return emergency || undefined;
  }
}

function createStorage(): IStorage {
  const dbUrl = process.env.DATABASE_URL?.trim();
  
  if (!dbUrl || dbUrl.length === 0) {
    console.warn("⚠️  DATABASE_URL not configured or empty. Using in-memory storage.");
    console.warn("⚠️  Data will be lost when the server restarts!");
    console.warn("⚠️  Check the Database tab in Replit to get your connection string.");
    console.warn("⚠️  The database may have been provisioned but credentials are not loaded.");
    return new MemStorage();
  }
  
  try {
    console.log("✅ DATABASE_URL found. Initializing PostgreSQL connection...");
    return new DatabaseStorage();
  } catch (error) {
    console.error("❌ Failed to initialize DatabaseStorage, falling back to MemStorage:", error);
    return new MemStorage();
  }
}

export const storage = createStorage();
