import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import session from "express-session";

// Extend express session data
declare module "express-session" {
  interface SessionData {
    studentId: string;
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Set up session middleware
  app.use(
    session({
      secret: process.env.SESSION_SECRET || "exam-portal-secret",
      resave: false,
      saveUninitialized: false,
      cookie: { secure: process.env.NODE_ENV === "production" }
    })
  );

  app.post(api.auth.login.path, async (req, res) => {
    try {
      const input = api.auth.login.input.parse(req.body);
      const student = await storage.getStudentByEnrollment(input.enrollmentNumber);
      
      if (!student || student.password !== input.password) {
        return res.status(401).json({ message: "Invalid enrollment number or password" });
      }

      // Set session
      req.session.studentId = student.id;
      res.json(student);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post(api.auth.logout.path, (req, res) => {
    req.session.destroy(() => {
      res.json({ success: true });
    });
  });

  app.get(api.auth.me.path, async (req, res) => {
    if (!req.session.studentId) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    
    const student = await storage.getStudentById(req.session.studentId);
    if (!student) {
      return res.status(401).json({ message: "Student not found" });
    }
    
    res.json(student);
  });

  app.get(api.exams.list.path, async (req, res) => {
    if (!req.session.studentId) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    
    const exams = await storage.getExamsForStudent(req.session.studentId);
    res.json(exams);
  });

  return httpServer;
}
