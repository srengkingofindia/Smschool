import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, GraduationCap, BookOpen, Bell } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminDashboard() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ["/api/admin/stats"],
  });

  const statCards = [
    {
      title: "Total Students",
      value: stats?.totalStudents || 0,
      icon: Users,
      color: "text-blue-600",
    },
    {
      title: "Total Teachers",
      value: stats?.totalTeachers || 0,
      icon: GraduationCap,
      color: "text-green-600",
    },
    {
      title: "Active Classes",
      value: stats?.totalClasses || 0,
      icon: BookOpen,
      color: "text-purple-600",
    },
    {
      title: "Announcements",
      value: stats?.totalAnnouncements || 0,
      icon: Bell,
      color: "text-orange-600",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Welcome back! Here's an overview of your school management system.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
              href="/admin/users"
              className="flex flex-col items-center justify-center p-6 rounded-md border border-border hover-elevate active-elevate-2 transition-colors"
              data-testid="link-quick-add-user"
            >
              <Users className="h-8 w-8 mb-2 text-primary" />
              <span className="text-sm font-medium">Manage Users</span>
            </a>
            <a
              href="/admin/classes"
              className="flex flex-col items-center justify-center p-6 rounded-md border border-border hover-elevate active-elevate-2 transition-colors"
              data-testid="link-quick-create-class"
            >
              <GraduationCap className="h-8 w-8 mb-2 text-primary" />
              <span className="text-sm font-medium">Manage Classes</span>
            </a>
            <a
              href="/admin/subjects"
              className="flex flex-col items-center justify-center p-6 rounded-md border border-border hover-elevate active-elevate-2 transition-colors"
              data-testid="link-quick-manage-subjects"
            >
              <BookOpen className="h-8 w-8 mb-2 text-primary" />
              <span className="text-sm font-medium">Manage Subjects</span>
            </a>
            <a
              href="/admin/announcements"
              className="flex flex-col items-center justify-center p-6 rounded-md border border-border hover-elevate active-elevate-2 transition-colors"
              data-testid="link-quick-announcements"
            >
              <Bell className="h-8 w-8 mb-2 text-primary" />
              <span className="text-sm font-medium">Announcements</span>
            </a>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">System Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">System Status</span>
              <span className="text-sm font-medium text-green-600">Active</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Database</span>
              <span className="text-sm font-medium text-green-600">Connected</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Last Backup</span>
              <span className="text-sm font-medium">Auto-synced</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
