import type { Express } from "express";
import { createServer, type Server } from "http";
import * as firestoreService from "./firestore-service";
import { insertUserSchema, insertClassSchema, insertSubjectSchema, insertGradeSchema, insertAttendanceSchema, insertAnnouncementSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Admin Stats
  app.get("/api/admin/stats", async (req, res) => {
    try {
      const stats = await firestoreService.getAdminStats();
      res.json(stats);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Users
  app.get("/api/users", async (req, res) => {
    try {
      const users = await firestoreService.getAllUsers();
      res.json(users);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/teachers", async (req, res) => {
    try {
      const teachers = await firestoreService.getTeachers();
      res.json(teachers);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/users", async (req, res) => {
    try {
      const data = insertUserSchema.parse(req.body);
      // Create a dummy UID for now (in production, this would come from Firebase Auth)
      const uid = `user_${Date.now()}`;
      const user = await firestoreService.createUser(uid, data);
      res.json(user);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Special endpoint for creating users from authentication
  app.post("/api/users/create-from-auth", async (req, res) => {
    try {
      const { uid, ...data } = req.body;
      const user = await firestoreService.createUser(uid, data);
      res.json(user);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/users/:uid", async (req, res) => {
    try {
      await firestoreService.deleteUser(req.params.uid);
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Classes
  app.get("/api/classes", async (req, res) => {
    try {
      const classes = await firestoreService.getAllClasses();
      res.json(classes);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/classes", async (req, res) => {
    try {
      const data = insertClassSchema.parse(req.body);
      const classItem = await firestoreService.createClass(data);
      res.json(classItem);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/classes/:id", async (req, res) => {
    try {
      await firestoreService.deleteClass(req.params.id);
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Subjects
  app.get("/api/subjects", async (req, res) => {
    try {
      const subjects = await firestoreService.getAllSubjects();
      res.json(subjects);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/teacher/subjects", async (req, res) => {
    try {
      const teacherId = req.query.teacherId as string;
      if (!teacherId) {
        return res.status(400).json({ error: "Teacher ID required" });
      }
      const subjects = await firestoreService.getSubjectsByTeacher(teacherId);
      res.json(subjects);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/subjects", async (req, res) => {
    try {
      const data = insertSubjectSchema.parse(req.body);
      const subject = await firestoreService.createSubject(data);
      res.json(subject);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/subjects/:id", async (req, res) => {
    try {
      await firestoreService.deleteSubject(req.params.id);
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Students
  app.get("/api/students", async (req, res) => {
    try {
      const students = await firestoreService.getAllStudents();
      res.json(students);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/students/class/:classId", async (req, res) => {
    try {
      const students = await firestoreService.getStudentsByClass(req.params.classId);
      res.json(students);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/students", async (req, res) => {
    try {
      const data = req.body;
      const student = await firestoreService.createStudent(data);
      res.json(student);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/students/:id", async (req, res) => {
    try {
      await firestoreService.deleteStudent(req.params.id);
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Grades
  app.get("/api/student/grades", async (req, res) => {
    try {
      const studentId = req.query.studentId as string;
      if (!studentId) {
        return res.status(400).json({ error: "Student ID required" });
      }
      const grades = await firestoreService.getGradesByStudent(studentId);
      res.json(grades);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/grades", async (req, res) => {
    try {
      const data = insertGradeSchema.parse(req.body);
      const grade = await firestoreService.createGrade(data);
      res.json(grade);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/grades/bulk", async (req, res) => {
    try {
      const { grades } = req.body;
      await firestoreService.createGradesBulk(grades);
      res.json({ success: true });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Attendance
  app.get("/api/attendance/class/:classId", async (req, res) => {
    try {
      const attendance = await firestoreService.getAttendanceByClass(req.params.classId);
      res.json(attendance);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/student/attendance", async (req, res) => {
    try {
      const studentId = req.query.studentId as string;
      if (!studentId) {
        return res.status(400).json({ error: "Student ID required" });
      }
      const attendance = await firestoreService.getAttendanceByStudent(studentId);
      res.json(attendance);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/attendance", async (req, res) => {
    try {
      const data = insertAttendanceSchema.parse(req.body);
      const attendance = await firestoreService.createAttendance(data);
      res.json(attendance);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Announcements
  app.get("/api/announcements", async (req, res) => {
    try {
      const announcements = await firestoreService.getAllAnnouncements();
      res.json(announcements);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/announcements", async (req, res) => {
    try {
      const data = insertAnnouncementSchema.parse(req.body);
      const announcement = await firestoreService.createAnnouncement(data);
      res.json(announcement);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/announcements/:id", async (req, res) => {
    try {
      await firestoreService.deleteAnnouncement(req.params.id);
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Teacher Stats
  app.get("/api/teacher/stats", async (req, res) => {
    try {
      const teacherId = req.query.teacherId as string;
      if (!teacherId) {
        return res.status(400).json({ error: "Teacher ID required" });
      }
      const stats = await firestoreService.getTeacherStats(teacherId);
      res.json(stats);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/teacher/classes", async (req, res) => {
    try {
      const classes = await firestoreService.getAllClasses();
      res.json(classes);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Student Stats
  app.get("/api/student/stats", async (req, res) => {
    try {
      const studentId = req.query.studentId as string;
      if (!studentId) {
        return res.status(400).json({ error: "Student ID required" });
      }
      const stats = await firestoreService.getStudentStats(studentId);
      res.json(stats);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
