
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, MoreVertical, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { format, isPast, parseISO, startOfDay, addDays } from "date-fns";

const DUMMY_TASKS = [
  { id: "task_1", title: "Review Earnest Money Receipt", dueDate: new Date().toISOString(), status: "pending", assignedRole: "Coordinator" },
  { id: "task_2", title: "Schedule Home Inspection", dueDate: addDays(new Date(), 2).toISOString(), status: "pending", assignedRole: "Buyer Agent" },
  { id: "task_3", title: "Order Appraisal", dueDate: addDays(new Date(), 5).toISOString(), status: "pending", assignedRole: "Listing Agent" },
  { id: "task_4", title: "Verify Title Commitment", dueDate: addDays(new Date(), 7).toISOString(), status: "pending", assignedRole: "Attorney" },
  { id: "task_5", title: "Confirm Wire Instructions", dueDate: addDays(new Date(), 25).toISOString(), status: "pending", assignedRole: "Coordinator" },
];

export function TaskList({ transactionId }: { transactionId: string }) {
  const [tasks, setTasks] = useState(DUMMY_TASKS);

  const toggleTask = (taskId: string) => {
    setTasks(prev => prev.map(t => 
      t.id === taskId ? { ...t, status: t.status === 'completed' ? 'pending' : 'completed' } : t
    ));
  };

  const completedCount = tasks.filter(t => t.status === 'completed').length;

  return (
    <Card className="border-none shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
        <div>
          <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-primary" /> Task Checklist
          </CardTitle>
          <CardDescription className="text-xs font-medium">
            {completedCount} of {tasks.length} milestones reached
          </CardDescription>
        </div>
        <Button size="sm" variant="outline" className="h-8 text-xs font-semibold border-primary/20 hover:bg-primary/5">
          <Plus className="mr-1 h-3 w-3" /> Add Milestone
        </Button>
      </CardHeader>
      <CardContent className="pt-4 space-y-1">
        {tasks.map((task) => {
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
                  onCheckedChange={() => toggleTask(task.id)}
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
      </CardContent>
    </Card>
  );
}
