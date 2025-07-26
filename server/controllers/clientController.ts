import { Request, Response } from "express";
import { storage } from "../storage";
import { insertClientSchema } from "@shared/schema";

export const clientController = {
  async getAllClients(req: Request, res: Response) {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const clients = await storage.getClients();
      res.json(clients);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch clients" });
    }
  },

  async getClient(req: Request, res: Response) {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const client = await storage.getClient(req.params.id);
      if (!client) return res.status(404).json({ message: "Client not found" });
      res.json(client);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch client" });
    }
  },

  async createClient(req: Request, res: Response) {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const validatedData = insertClientSchema.parse(req.body);
      const client = await storage.createClient(validatedData);
      res.status(201).json(client);
    } catch (error) {
      res.status(400).json({ message: "Invalid client data" });
    }
  },

  async updateClient(req: Request, res: Response) {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const client = await storage.updateClient(req.params.id, req.body);
      res.json(client);
    } catch (error) {
      res.status(400).json({ message: "Failed to update client" });
    }
  },

  async deleteClient(req: Request, res: Response) {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      await storage.deleteClient(req.params.id);
      res.sendStatus(204);
    } catch (error) {
      res.status(400).json({ message: "Failed to delete client" });
    }
  }
};