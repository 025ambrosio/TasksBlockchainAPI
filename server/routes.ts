import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertHealthDataSchema, insertEmergencySchema } from "@shared/schema";
import {
  connectToPolkadot,
  storeEmergencyHash,
  getBlockchainStatus,
} from "./blockchain";

function calculateRiskLevel(heartRate: number): "NORMAL" | "HIGH" | "CRITICAL" {
  if (heartRate > 120 || heartRate < 50) {
    return "CRITICAL";
  } else if (heartRate > 100 || heartRate < 60) {
    return "HIGH";
  }
  return "NORMAL";
}

export async function registerRoutes(app: Express): Promise<Server> {
  console.log("🚀 Initializing Polkadot connection...");
  try {
    await connectToPolkadot();
  } catch (error) {
    console.warn("⚠️  Polkadot connection failed. App will run with limited blockchain features.");
  }

  app.get("/api/blockchain/test", async (req, res) => {
    try {
      const status = await getBlockchainStatus();
      res.json(status);
    } catch (error) {
      res.status(500).json({
        error: "Failed to get blockchain status",
        message: error instanceof Error ? error.message : String(error),
      });
    }
  });

  app.get("/api/stats", async (req, res) => {
    try {
      const allData = await storage.getAllHealthData();
      const latestReading = await storage.getLatestHealthData();

      const stats = {
        totalReadings: allData.length,
        normalReadings: allData.filter((d) => d.riskLevel === "NORMAL").length,
        highRiskReadings: allData.filter((d) => d.riskLevel === "HIGH").length,
        criticalReadings: allData.filter((d) => d.riskLevel === "CRITICAL").length,
        latestReading: latestReading || null,
      };

      res.json(stats);
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({
        error: "Failed to fetch statistics",
        message: error instanceof Error ? error.message : String(error),
      });
    }
  });

  app.get("/api/data", async (req, res) => {
    try {
      const allData = await storage.getAllHealthData();
      res.json(allData);
    } catch (error) {
      console.error("Error fetching health data:", error);
      res.status(500).json({
        error: "Failed to fetch health data",
        message: error instanceof Error ? error.message : String(error),
      });
    }
  });

  app.post("/api/emergency", async (req, res) => {
    try {
      const validatedData = insertEmergencySchema.parse(req.body);

      if (validatedData.txId) {
        validatedData.explorerUrl = `https://westend.subscan.io/extrinsic/${validatedData.txId}`;
      }

      const emergency = await storage.createEmergency(validatedData);

      console.log("🚨 Emergency created:", emergency);

      res.status(201).json(emergency);
    } catch (error) {
      console.error("Error creating emergency:", error);
      res.status(400).json({
        error: "Failed to create emergency",
        message: error instanceof Error ? error.message : String(error),
      });
    }
  });

  app.get("/api/emergencies", async (req, res) => {
    try {
      const emergencies = await storage.getAllEmergencies();
      res.json(emergencies);
    } catch (error) {
      console.error("Error fetching emergencies:", error);
      res.status(500).json({
        error: "Failed to fetch emergencies",
        message: error instanceof Error ? error.message : String(error),
      });
    }
  });

  app.post("/api/emergency/simulate", async (req, res) => {
    try {
      const { heartRate, patientName, location, notes } = req.body;

      if (!heartRate || typeof heartRate !== "number") {
        return res.status(400).json({
          error: "Invalid request",
          message: "heartRate is required and must be a number",
        });
      }

      const riskLevel = calculateRiskLevel(heartRate);

      console.log(`🧪 Simulating emergency: HR=${heartRate}, Risk=${riskLevel}`);

      const healthDataRecord = await storage.createHealthData({
        heartRate,
        riskLevel,
        patientName: patientName || "Simulation Patient",
        location: location || "Test Location",
      });

      let txId: string | null = null;
      let explorerUrl: string | undefined = undefined;

      if (riskLevel === "CRITICAL") {
        console.log("🔗 CRITICAL emergency detected! Storing on blockchain...");
        
        try {
          txId = await storeEmergencyHash({
            heartRate,
            riskLevel,
            timestamp: healthDataRecord.timestamp.toISOString(),
            patientName: patientName || "Simulation Patient",
            location: location || "Test Location",
          });

          if (txId) {
            console.log(`✅ Blockchain transaction successful: ${txId}`);
            explorerUrl = `https://westend.subscan.io/extrinsic/${txId}`;

            await storage.createHealthData({
              heartRate,
              riskLevel,
              txId,
              patientName: patientName || "Simulation Patient",
              location: location || "Test Location",
            });
          }
        } catch (blockchainError) {
          console.error("⚠️  Blockchain recording failed (non-fatal):", blockchainError);
        }
      }

      if (riskLevel === "CRITICAL" || riskLevel === "HIGH") {
        const emergency = await storage.createEmergency({
          heartRate,
          riskLevel: riskLevel as "HIGH" | "CRITICAL",
          txId,
          explorerUrl,
          patientName: patientName || "Simulation Patient",
          location: location || "Test Location",
          notes: notes || `Simulated ${riskLevel} emergency`,
        });

        res.status(201).json({
          message: "Emergency simulated successfully",
          emergency,
          healthData: healthDataRecord,
          blockchainRecorded: !!txId,
        });
      } else {
        res.status(200).json({
          message: "Health data recorded (no emergency)",
          healthData: healthDataRecord,
          blockchainRecorded: false,
        });
      }
    } catch (error) {
      console.error("Error simulating emergency:", error);
      res.status(500).json({
        error: "Failed to simulate emergency",
        message: error instanceof Error ? error.message : String(error),
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
