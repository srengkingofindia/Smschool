import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ClipboardList, Calendar, TrendingUp } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function StudentDashboard() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ["/api/student/stats"],
  });

  const statCards = [
    {
      title: "Current GPA",
      value: stats?.gpa?.toFixed(2) || "0.00",
      icon: TrendingUp,
      color: "text-blue-600",
    },
    {
      title: "Total Subjects",
      value: stats?.totalSubjects || 0,
      icon: ClipboardList,
      color: "text-green-600",
    },
    {
      title: "Attendance Rate",
      value: `${stats?.attendanceRate || 0}%`,
      icon: Calendar,
      color: "text-purple-600",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Student Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          View your grades, attendance, and announcements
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
            <CardTitle className="text-xl">Quick Links</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <a
              href="/student/grades"
              className="flex flex-col items-center justify-center p-6 rounded-md border border-border hover-elevate active-elevate-2 transition-colors"
              data-testid="link-quick-view-grades"
            >
              <ClipboardList className="h-8 w-8 mb-2 text-primary" />
              <span className="text-sm font-medium">My Grades</span>
            </a>
            <a
              href="/student/attendance"
              className="flex flex-col items-center justify-center p-6 rounded-md border border-border hover-elevate active-elevate-2 transition-colors"
              data-testid="link-quick-view-attendance"
            >
              <Calendar className="h-8 w-8 mb-2 text-primary" />
              <span className="text-sm font-medium">My Attendance</span>
            </a>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Academic Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Class</span>
              <span className="text-sm font-medium">{stats?.className || "Not assigned"}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Highest Score</span>
              <span className="text-sm font-medium">{stats?.highestScore || 0}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Average Score</span>
              <span className="text-sm font-medium">{stats?.averageScore?.toFixed(1) || 0}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
