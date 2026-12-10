import React, { createContext, useCallback, useContext, useState } from 'react';
import type { CourseCategory, StudentProfile } from '../../shared/types.ts';
import { apiRequest } from '../lib/api.ts';

interface AuthContextValue {
  student: StudentProfile | null;
  studentToken: string | null;
  adminToken: string | null;
  registerStudent: (
    fullName: string,
    mobile: string,
    courseCategory: CourseCategory,
  ) => Promise<StudentProfile>;
  loginStudent: (fullName: string, mobile: string) => Promise<StudentProfile>;
  logoutStudent: () => void;
  toggleSavedCourse: (courseId: string) => Promise<void>;
  recordRecentCourse: (courseId: string) => Promise<void>;
  setAdminSession: (token: string | null) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  // Tokens are stored strictly in React memory (never localStorage/sessionStorage)
  const [studentToken, setStudentToken] = useState<string | null>(null);
  const [student, setStudent] = useState<StudentProfile | null>(null);
  const [adminToken, setAdminToken] = useState<string | null>(null);

  const registerStudent = useCallback(
    async (fullName: string, mobile: string, courseCategory: CourseCategory) => {
      const res = await apiRequest<{ token: string; student: StudentProfile }>(
        '/api/students/register',
        {
          method: 'POST',
          body: JSON.stringify({ fullName, mobile, courseCategory }),
        },
      );
      setStudentToken(res.token);
      setStudent(res.student);
      return res.student;
    },
    [],
  );

  const loginStudent = useCallback(async (fullName: string, mobile: string) => {
    const res = await apiRequest<{ token: string; student: StudentProfile }>(
      '/api/students/login',
      {
        method: 'POST',
        body: JSON.stringify({ fullName, mobile }),
      },
    );
    setStudentToken(res.token);
    setStudent(res.student);
    return res.student;
  }, []);

  const logoutStudent = useCallback(() => {
    setStudentToken(null);
    setStudent(null);
  }, []);

  const toggleSavedCourse = useCallback(
    async (courseId: string) => {
      if (!studentToken) return;
      const res = await apiRequest<{ student: StudentProfile }>('/api/student/saved-courses', {
        method: 'POST',
        token: studentToken,
        body: JSON.stringify({ courseId }),
      });
      setStudent(res.student);
    },
    [studentToken],
  );

  const recordRecentCourse = useCallback(
    async (courseId: string) => {
      if (!studentToken) return;
      try {
        const res = await apiRequest<{ student: StudentProfile }>('/api/student/recent-courses', {
          method: 'POST',
          token: studentToken,
          body: JSON.stringify({ courseId }),
        });
        setStudent(res.student);
      } catch {
        // Non-blocking recent tracking
      }
    },
    [studentToken],
  );

  const setAdminSession = useCallback((token: string | null) => {
    setAdminToken(token);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        student,
        studentToken,
        adminToken,
        registerStudent,
        loginStudent,
        logoutStudent,
        toggleSavedCourse,
        recordRecentCourse,
        setAdminSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
