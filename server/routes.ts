import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { storage } from "./storage";
import { insertBadgeSchema, insertContractInfoSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Badge routes
  app.post("/api/badges", async (req, res) => {
    try {
      const badge = insertBadgeSchema.parse(req.body);
      const newBadge = await storage.createBadge(badge);
      res.json(newBadge);
    } catch (error) {
      res.status(400).json({ error: "Invalid badge data" });
    }
  });

  app.get("/api/badges", async (req, res) => {
    try {
      const badges = await storage.getBadges();
      res.json(badges);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch badges" });
    }
  });

  app.get("/api/badges/:address", async (req, res) => {
    try {
      const { address } = req.params;
      const badge = await storage.getBadgeByAddress(address);
      if (!badge) {
        res.status(404).json({ error: "Badge not found" });
        return;
      }
      res.json(badge);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch badge" });
    }
  });

  // Contract info routes
  app.post("/api/contract", async (req, res) => {
    try {
      const contractInfo = insertContractInfoSchema.parse(req.body);
      const newContractInfo = await storage.createContractInfo(contractInfo);
      res.json(newContractInfo);
    } catch (error) {
      res.status(400).json({ error: "Invalid contract data" });
    }
  });

  app.get("/api/contract", async (req, res) => {
    try {
      const contractInfo = await storage.getContractInfo();
      if (!contractInfo) {
        res.status(404).json({ error: "Contract info not found" });
        return;
      }
      res.json(contractInfo);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch contract info" });
    }
  });

  app.patch("/api/contract/supply", async (req, res) => {
    try {
      const { totalSupply } = z.object({ totalSupply: z.number() }).parse(req.body);
      const updatedContract = await storage.updateTotalSupply(totalSupply);
      if (!updatedContract) {
        res.status(404).json({ error: "Contract not found" });
        return;
      }
      res.json(updatedContract);
    } catch (error) {
      res.status(400).json({ error: "Invalid supply data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
