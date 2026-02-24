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
import { format, isPast, parseISO, startOfDay } from "date-fns";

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
      title: "New Action Item",
      description: "Follow up required",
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
          <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-primary" /> Task Checklist
          </CardTitle>
          <CardDescription className="text-xs font-medium">
            {completedCount} of {tasks?.length || 0} milestones reached
          </CardDescription>
        </div>
        <Button size="sm" variant="outline" className="h-8 text-xs font-semibold border-primary/20 hover:bg-primary/5" onClick={handleAddCustom}>
          <Plus className="mr-1 h-3 w-3" /> Add Milestone
        </Button>
      </CardHeader>
      <CardContent className="pt-4 space-y-1">
        {sortedTasks.map((task) => {
          const dueDate = parseISO(task.dueDate);
          const isOverdue = task.status !== 'completed' && isPast(startOfDay(dueDate)) && startOfDay(dueDate).getTime() !== startOfDay(new Date()).getTime();
          
          return (
            <div 
              key={task.id} 
              className={cn(
                "flex items-center justify-between p-3 rounded-xl border border-transparent transition-all group",
                task.status === 'completed' ? "opacity-40 grayscale bg-muted/10" : "hover:border-border/50 hover:bg-muted/20"
              )}
            >
              <div className="flex items-center gap-4">
                <Checkbox 
                  checked={task.status === 'completed'} 
                  onCheckedChange={() => toggleTask(task.id, task.status)}
                  className="rounded-full h-5 w-5 border-2 data-[state=checked]:bg-primary"
                />
                <div className="flex flex-col">
                  <span className={cn("text-sm font-bold", task.status === 'completed' && "line-through text-muted-foreground")}>
                    {task.title}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className={cn(
                      "text-[10px] flex items-center gap-1 font-bold tracking-tight uppercase",
                      isOverdue ? "text-destructive" : "text-muted-foreground"
                    )}>
                      <Clock className="h-3 w-3" /> {format(dueDate, "MMM d")}
                    </span>
                    <span className="text-[10px] text-muted-foreground/70 uppercase font-bold tracking-tight">Assignee: {task.assignedRole}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {isOverdue && (
                  <Badge variant="destructive" className="h-5 px-1.5 text-[9px] uppercase font-black">
                    Overdue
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
          <div className="py-20 text-center border-2 border-dashed rounded-2xl">
            <p className="text-sm text-muted-foreground">No tasks generated for this file context.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
