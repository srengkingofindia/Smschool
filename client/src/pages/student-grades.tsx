import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

export default function StudentGrades() {
  const { data: grades, isLoading } = useQuery({
    queryKey: ["/api/student/grades"],
  });

  const getGradeColor = (score: number) => {
    if (score >= 90) return "text-green-600";
    if (score >= 80) return "text-blue-600";
    if (score >= 70) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">My Grades</h1>
        <p className="text-muted-foreground mt-2">
          View your grades across all subjects and terms
        </p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-3/4" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-12 w-24" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : !grades || grades.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <p className="text-muted-foreground">No grades available yet. Your teacher will add them soon.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {grades.map((grade: any) => (
            <Card key={grade.id} data-testid={`card-grade-${grade.id}`}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg">{grade.subjectName}</CardTitle>
                  <Badge variant="outline">{grade.term}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className={`text-4xl font-bold ${getGradeColor(grade.score)}`}>
                  {grade.score}
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  out of 100
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
