
"use client";

import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, AlertTriangle, MoreVertical, Plus, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCollection, useFirestore, useAuth } from "@/firebase";
import { collection, query, where, updateDoc, doc, addDoc } from "firebase/firestore";
import { Task } from "@/types";
import { format, isPast, parseISO } from "date-fns";

export function TaskList({ transactionId }: { transactionId: string }) {
  const db = useFirestore();
  const { user } = useAuth();
  
  const tasksQuery = useMemo(() => {
    if (!db) return null;
    return query(collection(db, "tasks"), where("transactionId", "==", transactionId));
  }, [db, transactionId]);

  const { data: tasks, loading } = useCollection<Task>(tasksQuery);

  const toggleTask = (taskId: string, currentStatus: string) => {
    if (!db) return;
    const taskRef = doc(db, "tasks", taskId);
    updateDoc(taskRef, { status: currentStatus === 'completed' ? 'pending' : 'completed' });
  };

  const handleAddCustom = () => {
    if (!db || !user) return;
    addDoc(collection(db, "tasks"), {
      transactionId,
      title: "New Custom Task",
      description: "Enter details here",
      dueDate: new Date().toISOString(),
      status: "pending",
      assignedRole: "Coordinator",
      createdAt: new Date().toISOString(),
    });
  };

  if (loading) return <div className="p-8 text-center"><Loader2 className="animate-spin inline-block mr-2" /> Loading workflow...</div>;

  const sortedTasks = [...(tasks || [])].sort((a, b) => {
    if (a.status === 'completed' && b.status !== 'completed') return 1;
    if (a.status !== 'completed' && b.status === 'completed') return -1;
    return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
  });

  const completedCount = tasks?.filter(t => t.status === 'completed').length || 0;

  return (
    <Card className="border-none shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
        <div>
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-primary" /> Workflow Checklist
          </CardTitle>
          <CardDescription className="text-xs">
            {completedCount} of {tasks?.length || 0} tasks completed
          </CardDescription>
        </div>
        <Button size="sm" variant="ghost" className="h-8 text-xs text-primary" onClick={handleAddCustom}>
          <Plus className="mr-1 h-3 w-3" /> Custom Task
        </Button>
      </CardHeader>
      <CardContent className="pt-6 space-y-2">
        {sortedTasks.map((task) => {
          const dueDate = parseISO(task.dueDate);
          const isOverdue = task.status !== 'completed' && isPast(dueDate);
          
          return (
            <div 
              key={task.id} 
              className={cn(
                "flex items-center justify-between p-3 rounded-lg border border-transparent transition-all group",
                task.status === 'completed' ? "opacity-50 grayscale bg-muted/20" : "hover:border-border/50 hover:bg-muted/30"
              )}
            >
              <div className="flex items-center gap-4">
                <Checkbox 
                  checked={task.status === 'completed'} 
                  onCheckedChange={() => toggleTask(task.id, task.status)}
                  className="rounded-full h-5 w-5 border-2"
                />
                <div className="flex flex-col">
                  <span className={cn("text-sm font-medium", task.status === 'completed' && "line-through")}>
                    {task.title}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] text-muted-foreground flex items-center gap-1 font-medium">
                      <Clock className="h-3 w-3" /> Due {format(dueDate, "MMM d")}
                    </span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-tight">{task.assignedRole}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {isOverdue && (
                  <Badge variant="destructive" className="h-5 px-1.5 text-[9px] animate-pulse">
                    <AlertTriangle className="h-2 w-2 mr-1" /> Overdue
                  </Badge>
                )}
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground opacity-0 group-hover:opacity-100">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </div>
            </div>
          );
        })}
        {sortedTasks.length === 0 && (
          <p className="text-center py-8 text-sm text-muted-foreground">No tasks generated. Use "Custom Task" to start.</p>
        )}
      </CardContent>
    </Card>
  );
}
