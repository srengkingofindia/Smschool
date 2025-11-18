import { initializeApp, cert, getApps } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { getAuth } from "firebase-admin/auth";
import type {
  User,
  InsertUser,
  Student,
  InsertStudent,
  Class,
  InsertClass,
  Subject,
  InsertSubject,
  Grade,
  InsertGrade,
  Attendance,
  InsertAttendance,
  Announcement,
  InsertAnnouncement,
} from "@shared/schema";

// Initialize Firebase Admin (only once)
if (getApps().length === 0) {
  // Use environment variables that are available on the server
  // Note: These should be the same as VITE_ prefixed ones, just without the prefix
  const projectId = process.env.VITE_FIREBASE_PROJECT_ID;
  
  initializeApp({
    projectId: projectId,
  });
}

export const db = getFirestore();
export const auth = getAuth();

// Users Collection
export async function getUser(uid: string): Promise<User | null> {
  const doc = await db.collection("users").doc(uid).get();
  if (!doc.exists) return null;
  return { ...doc.data(), uid: doc.id } as User;
}

export async function getAllUsers(): Promise<User[]> {
  const snapshot = await db.collection("users").get();
  return snapshot.docs.map((doc) => ({ ...doc.data(), uid: doc.id } as User));
}

export async function getTeachers(): Promise<User[]> {
  const snapshot = await db.collection("users").where("role", "==", "teacher").get();
  return snapshot.docs.map((doc) => ({ ...doc.data(), uid: doc.id } as User));
}

export async function createUser(uid: string, data: InsertUser): Promise<User> {
  const userData = {
    ...data,
    createdAt: new Date(),
  };
  await db.collection("users").doc(uid).set(userData);
  return { ...userData, uid } as User;
}

export async function deleteUser(uid: string): Promise<void> {
  await db.collection("users").doc(uid).delete();
}

// Classes Collection
export async function getAllClasses(): Promise<Class[]> {
  const snapshot = await db.collection("classes").get();
  const classes = await Promise.all(
    snapshot.docs.map(async (doc) => {
      const data = doc.data();
      let teacherName = null;
      if (data.teacherId) {
        const teacher = await getUser(data.teacherId);
        teacherName = teacher?.nameEn || null;
      }
      return { ...data, id: doc.id, teacherName } as Class & { teacherName?: string };
    })
  );
  return classes;
}

export async function getClass(id: string): Promise<Class | null> {
  const doc = await db.collection("classes").doc(id).get();
  if (!doc.exists) return null;
  return { ...doc.data(), id: doc.id } as Class;
}

export async function createClass(data: InsertClass): Promise<Class> {
  const classData = {
    ...data,
    createdAt: new Date(),
  };
  const docRef = await db.collection("classes").add(classData);
  return { ...classData, id: docRef.id } as Class;
}

export async function deleteClass(id: string): Promise<void> {
  await db.collection("classes").doc(id).delete();
}

// Subjects Collection
export async function getAllSubjects(): Promise<Subject[]> {
  const snapshot = await db.collection("subjects").get();
  const subjects = await Promise.all(
    snapshot.docs.map(async (doc) => {
      const data = doc.data();
      let teacherName = null;
      if (data.teacherId) {
        const teacher = await getUser(data.teacherId);
        teacherName = teacher?.nameEn || null;
      }
      return { ...data, id: doc.id, teacherName } as Subject & { teacherName?: string };
    })
  );
  return subjects;
}

export async function getSubjectsByTeacher(teacherId: string): Promise<Subject[]> {
  const snapshot = await db.collection("subjects").where("teacherId", "==", teacherId).get();
  return snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id } as Subject));
}

export async function createSubject(data: InsertSubject): Promise<Subject> {
  const subjectData = {
    ...data,
    createdAt: new Date(),
  };
  const docRef = await db.collection("subjects").add(subjectData);
  return { ...subjectData, id: docRef.id } as Subject;
}

export async function deleteSubject(id: string): Promise<void> {
  await db.collection("subjects").doc(id).delete();
}

// Students Collection
export async function getAllStudents(): Promise<Student[]> {
  const snapshot = await db.collection("students").get();
  const students = await Promise.all(
    snapshot.docs.map(async (doc) => {
      const data = doc.data();
      let className = null;
      if (data.classId) {
        const classDoc = await getClass(data.classId);
        className = classDoc?.name || null;
      }
      return { ...data, id: doc.id, className } as Student & { className?: string };
    })
  );
  return students;
}

export async function getStudentsByClass(classId: string): Promise<Student[]> {
  const snapshot = await db.collection("students").where("classId", "==", classId).get();
  const students = await Promise.all(
    snapshot.docs.map(async (doc) => {
      const data = doc.data();
      const classDoc = await getClass(classId);
      const className = classDoc?.name || null;
      return { ...data, id: doc.id, className } as Student & { className?: string };
    })
  );
  return students;
}

export async function createStudent(data: InsertStudent): Promise<Student> {
  const studentData = {
    ...data,
    createdAt: new Date(),
  };
  const docRef = await db.collection("students").add(studentData);
  return { ...studentData, id: docRef.id } as Student;
}

export async function deleteStudent(id: string): Promise<void> {
  await db.collection("students").doc(id).delete();
}

// Grades Collection
export async function getGradesByStudent(studentId: string): Promise<Grade[]> {
  const snapshot = await db.collection("grades").where("studentId", "==", studentId).get();
  const grades = await Promise.all(
    snapshot.docs.map(async (doc) => {
      const data = doc.data();
      const subject = await db.collection("subjects").doc(data.subjectId).get();
      const subjectName = subject.exists ? subject.data()?.name : "Unknown";
      return { 
        ...data, 
        id: doc.id, 
        subjectName,
        dateRecorded: data.dateRecorded?.toDate() 
      } as Grade & { subjectName: string };
    })
  );
  return grades;
}

export async function createGrade(data: InsertGrade): Promise<Grade> {
  const gradeData = {
    ...data,
    dateRecorded: new Date(),
    createdAt: new Date(),
  };
  const docRef = await db.collection("grades").add(gradeData);
  return { ...gradeData, id: docRef.id } as Grade;
}

export async function createGradesBulk(grades: InsertGrade[]): Promise<void> {
  const batch = db.batch();
  grades.forEach((grade) => {
    const docRef = db.collection("grades").doc();
    batch.set(docRef, {
      ...grade,
      dateRecorded: new Date(),
      createdAt: new Date(),
    });
  });
  await batch.commit();
}

// Attendance Collection
export async function getAttendanceByClass(classId: string): Promise<Attendance[]> {
  const snapshot = await db.collection("attendance").where("classId", "==", classId).get();
  return snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id } as Attendance));
}

export async function getAttendanceByStudent(studentId: string): Promise<Attendance[]> {
  const snapshot = await db.collection("attendance").get();
  const attendanceRecords = [];
  
  for (const doc of snapshot.docs) {
    const data = doc.data();
    const studentRecord = data.records?.find((r: any) => r.studentId === studentId);
    if (studentRecord) {
      const classDoc = await getClass(data.classId);
      attendanceRecords.push({
        id: doc.id,
        date: data.date,
        status: studentRecord.status,
        className: classDoc?.name || "Unknown",
      });
    }
  }
  
  return attendanceRecords;
}

export async function createAttendance(data: InsertAttendance): Promise<Attendance> {
  const attendanceData = {
    ...data,
    createdAt: new Date(),
  };
  const docRef = await db.collection("attendance").add(attendanceData);
  return { ...attendanceData, id: docRef.id } as Attendance;
}

// Announcements Collection
export async function getAllAnnouncements(): Promise<Announcement[]> {
  const snapshot = await db
    .collection("announcements")
    .orderBy("timestamp", "desc")
    .get();
  return snapshot.docs.map((doc) => ({
    ...doc.data(),
    id: doc.id,
    timestamp: doc.data().timestamp?.toDate(),
  } as Announcement));
}

export async function createAnnouncement(data: InsertAnnouncement): Promise<Announcement> {
  const announcementData = {
    ...data,
    timestamp: new Date(),
    createdAt: new Date(),
  };
  const docRef = await db.collection("announcements").add(announcementData);
  return { ...announcementData, id: docRef.id } as Announcement;
}

export async function deleteAnnouncement(id: string): Promise<void> {
  await db.collection("announcements").doc(id).delete();
}

// Stats calculations
export async function getAdminStats() {
  const usersSnapshot = await db.collection("users").get();
  const classesSnapshot = await db.collection("classes").get();
  const announcementsSnapshot = await db.collection("announcements").get();
  
  const totalStudents = usersSnapshot.docs.filter((doc) => doc.data().role === "student").length;
  const totalTeachers = usersSnapshot.docs.filter((doc) => doc.data().role === "teacher").length;
  
  return {
    totalStudents,
    totalTeachers,
    totalClasses: classesSnapshot.size,
    totalAnnouncements: announcementsSnapshot.size,
  };
}

export async function getTeacherStats(teacherId: string) {
  const subjects = await getSubjectsByTeacher(teacherId);
  const classIds = [...new Set(subjects.flatMap((s) => s.classIds))];
  
  return {
    myClasses: classIds.length,
    totalSubjects: subjects.length,
    totalStudents: 0, // Would need to count students across all classes
    pendingGrades: 0,
    classesToday: classIds.length,
    attendanceTaken: 0,
  };
}

export async function getStudentStats(studentId: string) {
  const grades = await getGradesByStudent(studentId);
  const student = await db.collection("students").doc(studentId).get();
  const studentData = student.data();
  
  let className = "Not assigned";
  if (studentData?.classId) {
    const classDoc = await getClass(studentData.classId);
    className = classDoc?.name || "Not assigned";
  }
  
  const scores = grades.map((g) => g.score);
  const averageScore = scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
  const highestScore = scores.length > 0 ? Math.max(...scores) : 0;
  
  return {
    gpa: averageScore / 25, // Convert to 4.0 scale
    totalSubjects: grades.length,
    attendanceRate: 95, // Placeholder
    className,
    averageScore,
    highestScore,
  };
}
