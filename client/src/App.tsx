import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/lib/auth-context";
import { ThemeProvider } from "@/lib/theme-provider";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import NotFound from "@/pages/not-found";
import LoginPage from "@/pages/login";
import AdminDashboard from "@/pages/admin-dashboard";
import AdminUsers from "@/pages/admin-users";
import AdminClasses from "@/pages/admin-classes";
import AdminSubjects from "@/pages/admin-subjects";
import AdminAnnouncements from "@/pages/admin-announcements";
import TeacherDashboard from "@/pages/teacher-dashboard";
import TeacherGrades from "@/pages/teacher-grades";
import TeacherAttendance from "@/pages/teacher-attendance";
import TeacherClasses from "@/pages/teacher-classes";
import StudentDashboard from "@/pages/student-dashboard";
import StudentGrades from "@/pages/student-grades";
import StudentAttendance from "@/pages/student-attendance";
import Announcements from "@/pages/announcements";

function ProtectedRoute({ 
  component: Component, 
  allowedRoles 
}: { 
  component: React.ComponentType; 
  allowedRoles: string[] 
}) {
  const { user, userProfile, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user || !userProfile) {
    return <Redirect to="/login" />;
  }

  if (!allowedRoles.includes(userProfile.role)) {
    return <Redirect to={`/${userProfile.role}`} />;
  }

  return <Component />;
}

function Router() {
  return (
    <Switch>
      <Route path="/login" component={LoginPage} />
      
      {/* Admin Routes */}
      <Route path="/admin">
        {() => <ProtectedRoute component={AdminDashboard} allowedRoles={["admin"]} />}
      </Route>
      <Route path="/admin/users">
        {() => <ProtectedRoute component={AdminUsers} allowedRoles={["admin"]} />}
      </Route>
      <Route path="/admin/classes">
        {() => <ProtectedRoute component={AdminClasses} allowedRoles={["admin"]} />}
      </Route>
      <Route path="/admin/subjects">
        {() => <ProtectedRoute component={AdminSubjects} allowedRoles={["admin"]} />}
      </Route>
      <Route path="/admin/announcements">
        {() => <ProtectedRoute component={AdminAnnouncements} allowedRoles={["admin"]} />}
      </Route>

      {/* Teacher Routes */}
      <Route path="/teacher">
        {() => <ProtectedRoute component={TeacherDashboard} allowedRoles={["teacher"]} />}
      </Route>
      <Route path="/teacher/grades">
        {() => <ProtectedRoute component={TeacherGrades} allowedRoles={["teacher"]} />}
      </Route>
      <Route path="/teacher/attendance">
        {() => <ProtectedRoute component={TeacherAttendance} allowedRoles={["teacher"]} />}
      </Route>
      <Route path="/teacher/classes">
        {() => <ProtectedRoute component={TeacherClasses} allowedRoles={["teacher"]} />}
      </Route>
      <Route path="/teacher/announcements">
        {() => <ProtectedRoute component={Announcements} allowedRoles={["teacher"]} />}
      </Route>

      {/* Student Routes */}
      <Route path="/student">
        {() => <ProtectedRoute component={StudentDashboard} allowedRoles={["student"]} />}
      </Route>
      <Route path="/student/grades">
        {() => <ProtectedRoute component={StudentGrades} allowedRoles={["student"]} />}
      </Route>
      <Route path="/student/attendance">
        {() => <ProtectedRoute component={StudentAttendance} allowedRoles={["student"]} />}
      </Route>
      <Route path="/student/announcements">
        {() => <ProtectedRoute component={Announcements} allowedRoles={["student"]} />}
      </Route>

      {/* Default redirect */}
      <Route path="/">
        {() => {
          const { user, userProfile, loading } = useAuth();
          
          if (loading) {
            return (
              <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                  <p className="mt-4 text-muted-foreground">Loading...</p>
                </div>
              </div>
            );
          }

          if (!user || !userProfile) {
            return <Redirect to="/login" />;
          }

          if (userProfile.role === "admin") {
            return <Redirect to="/admin" />;
          } else if (userProfile.role === "teacher") {
            return <Redirect to="/teacher" />;
          } else if (userProfile.role === "student") {
            return <Redirect to="/student" />;
          }

          return <Redirect to="/login" />;
        }}
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function AppContent() {
  const { user, userProfile } = useAuth();
  const sidebarStyle = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  if (!user || !userProfile) {
    return <Router />;
  }

  return (
    <SidebarProvider style={sidebarStyle as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between p-4 border-b">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <ThemeToggle />
          </header>
          <main className="flex-1 overflow-auto p-6 md:p-8">
            <Router />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <TooltipProvider>
            <AppContent />
            <Toaster />
          </TooltipProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
