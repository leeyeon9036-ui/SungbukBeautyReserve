import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBookingSchema, insertAdvertiserSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/bookings", async (req, res) => {
    try {
      const validatedData = insertBookingSchema.parse(req.body);
      const booking = await storage.createBooking(validatedData);
      res.json(booking);
    } catch (error: any) {
      console.error("Error creating booking:", error);
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/bookings", async (req, res) => {
    try {
      const bookings = await storage.getAllBookings();
      res.json(bookings);
    } catch (error: any) {
      console.error("Error fetching bookings:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/advertisers", async (req, res) => {
    try {
      const validatedData = insertAdvertiserSchema.parse(req.body);
      const advertiser = await storage.createAdvertiser(validatedData);
      res.json(advertiser);
    } catch (error: any) {
      console.error("Error creating advertiser:", error);
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/advertisers", async (req, res) => {
    try {
      const advertisers = await storage.getAllAdvertisers();
      res.json(advertisers);
    } catch (error: any) {
      console.error("Error fetching advertisers:", error);
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
