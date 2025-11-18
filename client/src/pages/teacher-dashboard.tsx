import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, ClipboardList, Calendar } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function TeacherDashboard() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ["/api/teacher/stats"],
  });

  const statCards = [
    {
      title: "My Classes",
      value: stats?.myClasses || 0,
      icon: GraduationCap,
      color: "text-blue-600",
    },
    {
      title: "Total Students",
      value: stats?.totalStudents || 0,
      icon: Calendar,
      color: "text-green-600",
    },
    {
      title: "Pending Grades",
      value: stats?.pendingGrades || 0,
      icon: ClipboardList,
      color: "text-orange-600",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Teacher Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Welcome back! Manage your classes, grades, and attendance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((stat) => (
          <Card key={stat.title} data-testid={`card-stat-${stat.title.toLowerCase().replace(/\s+/g, "-")}`}>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-10 w-24" />
              ) : (
                <div className="text-4xl font-bold">{stat.value}</div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <a
              href="/teacher/grades"
              className="flex flex-col items-center justify-center p-6 rounded-md border border-border hover-elevate active-elevate-2 transition-colors"
              data-testid="link-quick-enter-grades"
            >
              <ClipboardList className="h-8 w-8 mb-2 text-primary" />
              <span className="text-sm font-medium">Enter Grades</span>
            </a>
            <a
              href="/teacher/attendance"
              className="flex flex-col items-center justify-center p-6 rounded-md border border-border hover-elevate active-elevate-2 transition-colors"
              data-testid="link-quick-take-attendance"
            >
              <Calendar className="h-8 w-8 mb-2 text-primary" />
              <span className="text-sm font-medium">Take Attendance</span>
            </a>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Today's Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Classes Today</span>
              <span className="text-sm font-medium">{stats?.classesToday || 0}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Attendance Taken</span>
              <span className="text-sm font-medium">{stats?.attendanceTaken || 0}/{stats?.classesToday || 0}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
