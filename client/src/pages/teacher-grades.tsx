import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Skeleton } from "@/components/ui/skeleton";

export default function TeacherGrades() {
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedTerm, setSelectedTerm] = useState("Term 1");
  const [grades, setGrades] = useState<Record<string, number>>({});
  const { toast } = useToast();

  const { data: subjects } = useQuery({
    queryKey: ["/api/teacher/subjects"],
  });

  const { data: students, isLoading } = useQuery({
    queryKey: ["/api/students", selectedSubject],
    enabled: !!selectedSubject,
  });

  const saveMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("POST", "/api/grades/bulk", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/grades"] });
      toast({ title: "Grades saved successfully" });
      setGrades({});
    },
    onError: () => {
      toast({ title: "Failed to save grades", variant: "destructive" });
    },
  });

  const handleSave = () => {
    const gradeEntries = Object.entries(grades).map(([studentId, score]) => ({
      studentId,
      subjectId: selectedSubject,
      term: selectedTerm,
      score,
    }));

    if (gradeEntries.length === 0) {
      toast({ title: "No grades to save", variant: "destructive" });
      return;
    }

    saveMutation.mutate({ grades: gradeEntries });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Grade Entry</h1>
        <p className="text-muted-foreground mt-2">
          Enter and manage student grades for your subjects
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Select Subject and Term</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                <SelectTrigger id="subject" data-testid="select-subject">
                  <SelectValue placeholder="Select a subject" />
                </SelectTrigger>
                <SelectContent>
                  {subjects?.map((subject: any) => (
                    <SelectItem key={subject.id} value={subject.id}>
                      {subject.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="term">Term</Label>
              <Select value={selectedTerm} onValueChange={setSelectedTerm}>
                <SelectTrigger id="term" data-testid="select-term">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Term 1">Term 1</SelectItem>
                  <SelectItem value="Term 2">Term 2</SelectItem>
                  <SelectItem value="Final">Final</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {selectedSubject && (
        <Card>
          <CardHeader>
            <CardTitle>Student Grades</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            ) : !students || students.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No students found for this subject.</p>
              </div>
            ) : (
              <>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student Name</TableHead>
                      <TableHead>Class</TableHead>
                      <TableHead>Score (0-100)</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {students.map((student: any) => (
                      <TableRow key={student.id} data-testid={`row-student-${student.id}`}>
                        <TableCell className="font-medium">{student.nameEn}</TableCell>
                        <TableCell>{student.className}</TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="0"
                            max="100"
                            placeholder="Enter score"
                            value={grades[student.id] || ""}
                            onChange={(e) =>
                              setGrades((prev) => ({
                                ...prev,
                                [student.id]: parseFloat(e.target.value) || 0,
                              }))
                            }
                            data-testid={`input-score-${student.id}`}
                            className="max-w-32"
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <div className="flex justify-end mt-6">
                  <Button
                    onClick={handleSave}
                    disabled={saveMutation.isPending}
                    data-testid="button-save-grades"
                  >
                    {saveMutation.isPending ? "Saving..." : "Save Grades"}
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
