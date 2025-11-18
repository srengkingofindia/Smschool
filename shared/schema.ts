import { z } from "zod";

// User Roles
export type UserRole = "admin" | "teacher" | "student";

// Users Collection Schema
export const userSchema = z.object({
  uid: z.string(),
  email: z.string().email(),
  nameKh: z.string().min(1, "Khmer name is required"),
  nameEn: z.string().min(1, "English name is required"),
  role: z.enum(["admin", "teacher", "student"]),
  photoURL: z.string().optional(),
  createdAt: z.date().optional(),
});

export const insertUserSchema = userSchema.omit({ uid: true, createdAt: true });
export type User = z.infer<typeof userSchema>;
export type InsertUser = z.infer<typeof insertUserSchema>;

// Students Collection Schema
export const studentSchema = z.object({
  id: z.string(),
  nameKh: z.string().min(1, "Khmer name is required"),
  nameEn: z.string().min(1, "English name is required"),
  dob: z.string(), // ISO date string
  classId: z.string(),
  contactParent: z.string().min(1, "Parent contact is required"),
  photoURL: z.string().optional(),
  userId: z.string().optional(), // Link to user account if student has login
  createdAt: z.date().optional(),
});

export const insertStudentSchema = studentSchema.omit({ id: true, createdAt: true });
export type Student = z.infer<typeof studentSchema>;
export type InsertStudent = z.infer<typeof insertStudentSchema>;

// Classes Collection Schema
export const classSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Class name is required"),
  level: z.string().min(1, "Level is required"),
  teacherId: z.string().optional(), // Primary teacher/homeroom
  createdAt: z.date().optional(),
});

export const insertClassSchema = classSchema.omit({ id: true, createdAt: true });
export type Class = z.infer<typeof classSchema>;
export type InsertClass = z.infer<typeof insertClassSchema>;

// Subjects Collection Schema
export const subjectSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Subject name is required"),
  teacherId: z.string(), // Teacher who teaches this subject
  classIds: z.array(z.string()).default([]), // Classes this subject is taught to
  createdAt: z.date().optional(),
});

export const insertSubjectSchema = subjectSchema.omit({ id: true, createdAt: true });
export type Subject = z.infer<typeof subjectSchema>;
export type InsertSubject = z.infer<typeof insertSubjectSchema>;

// Grades Collection Schema
export const gradeSchema = z.object({
  id: z.string(),
  studentId: z.string(),
  subjectId: z.string(),
  term: z.string(), // e.g., "Term 1", "Term 2", "Final"
  score: z.number().min(0).max(100),
  dateRecorded: z.date(),
  createdAt: z.date().optional(),
});

export const insertGradeSchema = gradeSchema.omit({ id: true, createdAt: true, dateRecorded: true });
export type Grade = z.infer<typeof gradeSchema>;
export type InsertGrade = z.infer<typeof insertGradeSchema>;

// Attendance Collection Schema
export const attendanceRecordSchema = z.object({
  studentId: z.string(),
  status: z.enum(["present", "absent"]),
});

export const attendanceSchema = z.object({
  id: z.string(),
  classId: z.string(),
  date: z.string(), // ISO date string
  records: z.array(attendanceRecordSchema),
  createdAt: z.date().optional(),
});

export const insertAttendanceSchema = attendanceSchema.omit({ id: true, createdAt: true });
export type Attendance = z.infer<typeof attendanceSchema>;
export type InsertAttendance = z.infer<typeof insertAttendanceSchema>;
export type AttendanceRecord = z.infer<typeof attendanceRecordSchema>;

// Announcements Collection Schema
export const announcementSchema = z.object({
  id: z.string(),
  title: z.string().min(1, "Title is required"),
  content: z.string().min(1, "Content is required"),
  authorId: z.string(),
  authorName: z.string(),
  timestamp: z.date(),
  createdAt: z.date().optional(),
});

export const insertAnnouncementSchema = announcementSchema.omit({ id: true, createdAt: true, timestamp: true });
export type Announcement = z.infer<typeof announcementSchema>;
export type InsertAnnouncement = z.infer<typeof insertAnnouncementSchema>;
