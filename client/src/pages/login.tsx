import { useEffect } from "react";
import { useAuth } from "@/lib/auth-context";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, LogIn } from "lucide-react";

export default function LoginPage() {
  const { user, userProfile, signInWithGoogle, loading } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!loading && user && userProfile) {
      // Redirect based on role
      if (userProfile.role === "admin") {
        setLocation("/admin");
      } else if (userProfile.role === "teacher") {
        setLocation("/teacher");
      } else if (userProfile.role === "student") {
        setLocation("/student");
      }
    }
  }, [user, userProfile, loading, setLocation]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
              <GraduationCap className="h-8 w-8 text-primary" />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold">School Management System</CardTitle>
          <CardDescription className="text-base">
            Sign in to access your dashboard and manage your school activities
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button
            onClick={signInWithGoogle}
            size="lg"
            className="w-full"
            data-testid="button-sign-in-google"
          >
            <LogIn className="mr-2 h-5 w-5" />
            Sign in with Google
          </Button>
          <p className="text-xs text-center text-muted-foreground">
            Contact your administrator if you need access to the system
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
