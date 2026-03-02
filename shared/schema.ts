import { z } from "zod";

export const studentSchema = z.object({
  id: z.string(),
  enrollmentNumber: z.string(),
  password: z.string(),
  name: z.string(),
});

export const examSchema = z.object({
  id: z.string(),
  studentId: z.string(),
  subject: z.string(),
  date: z.string(), // Format: YYYY-MM-DD
  time: z.string(), // e.g., 10:00 AM - 01:00 PM
  roomNumber: z.string(),
  seatNumber: z.string(),
});

export const loginRequestSchema = z.object({
  enrollmentNumber: z.string().min(1, "Enrollment number is required"),
  password: z.string().min(1, "Password is required"),
});

export type Student = z.infer<typeof studentSchema>;
export type Exam = z.infer<typeof examSchema>;
export type LoginRequest = z.infer<typeof loginRequestSchema>;
