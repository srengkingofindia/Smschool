import { LayoutDashboard, Users, GraduationCap, BookOpen, ClipboardList, Calendar, Bell, LogOut, UserCircle } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export function AppSidebar() {
  const { userProfile, user, signOut } = useAuth();
  const [location, setLocation] = useLocation();

  if (!userProfile) return null;

  const adminItems = [
    { title: "Dashboard", url: "/admin", icon: LayoutDashboard },
    { title: "User Management", url: "/admin/users", icon: Users },
    { title: "Class Management", url: "/admin/classes", icon: GraduationCap },
    { title: "Subject Management", url: "/admin/subjects", icon: BookOpen },
    { title: "Announcements", url: "/admin/announcements", icon: Bell },
  ];

  const teacherItems = [
    { title: "Dashboard", url: "/teacher", icon: LayoutDashboard },
    { title: "Grade Entry", url: "/teacher/grades", icon: ClipboardList },
    { title: "Attendance", url: "/teacher/attendance", icon: Calendar },
    { title: "My Classes", url: "/teacher/classes", icon: GraduationCap },
    { title: "Announcements", url: "/teacher/announcements", icon: Bell },
  ];

  const studentItems = [
    { title: "Dashboard", url: "/student", icon: LayoutDashboard },
    { title: "My Grades", url: "/student/grades", icon: ClipboardList },
    { title: "Attendance", url: "/student/attendance", icon: Calendar },
    { title: "Announcements", url: "/student/announcements", icon: Bell },
  ];

  const menuItems =
    userProfile.role === "admin"
      ? adminItems
      : userProfile.role === "teacher"
      ? teacherItems
      : studentItems;

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <Sidebar data-testid="sidebar-main">
      <SidebarContent>
        <SidebarGroup>
          <div className="p-6">
            <h1 className="text-xl font-bold text-foreground">SMS</h1>
            <p className="text-xs text-muted-foreground">School Management</p>
          </div>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location === item.url}
                    data-testid={`nav-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <a href={item.url} onClick={(e) => {
                      e.preventDefault();
                      setLocation(item.url);
                    }}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <div className="p-4 space-y-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src={userProfile.photoURL || user?.photoURL || ""} />
              <AvatarFallback>{getInitials(userProfile.nameEn)}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{userProfile.nameEn}</p>
              <p className="text-xs text-muted-foreground capitalize">{userProfile.role}</p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={signOut}
            data-testid="button-sign-out"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
