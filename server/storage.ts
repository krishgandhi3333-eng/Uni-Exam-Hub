import fs from "fs/promises";
import path from "path";
import { Student, Exam } from "@shared/schema";

const STUDENTS_FILE = path.join(process.cwd(), "students.json");
const EXAMS_FILE = path.join(process.cwd(), "exams.json");

export interface IStorage {
  getStudentByEnrollment(enrollmentNumber: string): Promise<Student | undefined>;
  getStudentById(id: string): Promise<Student | undefined>;
  getExamsForStudent(studentId: string): Promise<Exam[]>;
}

export class JsonStorage implements IStorage {
  private async readJson<T>(filePath: string): Promise<T[]> {
    try {
      const data = await fs.readFile(filePath, "utf-8");
      return JSON.parse(data);
    } catch (error) {
      if ((error as any).code === "ENOENT") {
        return [];
      }
      throw error;
    }
  }

  async getStudentByEnrollment(enrollmentNumber: string): Promise<Student | undefined> {
    const students = await this.readJson<Student>(STUDENTS_FILE);
    return students.find((s) => s.enrollmentNumber === enrollmentNumber);
  }

  async getStudentById(id: string): Promise<Student | undefined> {
    const students = await this.readJson<Student>(STUDENTS_FILE);
    return students.find((s) => s.id === id);
  }

  async getExamsForStudent(studentId: string): Promise<Exam[]> {
    const exams = await this.readJson<Exam>(EXAMS_FILE);
    return exams.filter((e) => e.studentId === studentId);
  }
}

export const storage = new JsonStorage();
