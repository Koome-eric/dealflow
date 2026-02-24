
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, MoreVertical, Plus, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { format, isPast, parseISO, startOfDay, addDays } from "date-fns";
import { toast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";

const INITIAL_TASKS = [
  { id: "task_1", title: "Review Earnest Money Receipt", dueDate: new Date().toISOString(), status: "pending", assignedRole: "Coordinator" },
  { id: "task_2", title: "Schedule Home Inspection", dueDate: addDays(new Date(), 2).toISOString(), status: "pending", assignedRole: "Buyer Agent" },
  { id: "task_3", title: "Order Appraisal", dueDate: addDays(new Date(), 5).toISOString(), status: "pending", assignedRole: "Listing Agent" },
  { id: "task_4", title: "Verify Title Commitment", dueDate: addDays(new Date(), 7).toISOString(), status: "pending", assignedRole: "Attorney" },
  { id: "task_5", title: "Confirm Wire Instructions", dueDate: addDays(new Date(), 25).toISOString(), status: "pending", assignedRole: "Coordinator" },
];

export function TaskList({ transactionId }: { transactionId: string }) {
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  const toggleTask = (taskId: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        const newStatus = t.status === 'completed' ? 'pending' : 'completed';
        if (newStatus === 'completed') {
          toast({ title: "Milestone Reached", description: `"${t.title}" marked as complete.` });
        }
        return { ...t, status: newStatus };
      }
      return t;
    }));
  };

  const addTask = () => {
    const newTask = {
      id: `task_${Date.now()}`,
      title: "New Custom Milestone",
      dueDate: addDays(new Date(), 1).toISOString(),
      status: "pending" as const,
      assignedRole: "Coordinator"
    };
    setTasks(prev => [...prev, newTask]);
    toast({ title: "Task Added", description: "New milestone inserted into workflow." });
  };

  const completedCount = tasks.filter(t => t.status === 'completed').length;
  const progress = (completedCount / tasks.length) * 100;

  return (
    <Card className="border-none shadow-sm overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between bg-muted/20 pb-6">
        <div className="space-y-2 flex-1">
          <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" /> Intelligent Workflow
          </CardTitle>
          <div className="flex items-center gap-4">
            <Progress value={progress} className="h-2 w-48" />
            <span className="text-[11px] font-black text-foreground/70 uppercase">
              {completedCount} / {tasks.length} Milestones
            </span>
          </div>
        </div>
        <Button size="sm" onClick={addTask} className="h-9 px-4 rounded-full bg-primary hover:bg-primary/90 shadow-md shadow-primary/20">
          <Plus className="mr-2 h-3 w-3" /> Add Milestone
        </Button>
      </CardHeader>
      <CardContent className="pt-6 space-y-2">
        {tasks.map((task) => {
          const dueDate = parseISO(task.dueDate);
          const isOverdue = task.status !== 'completed' && isPast(startOfDay(dueDate)) && startOfDay(dueDate).getTime() !== startOfDay(new Date()).getTime();
          
          return (
            <div 
              key={task.id} 
              className={cn(
                "flex items-center justify-between p-4 rounded-xl border-2 transition-all group",
                task.status === 'completed' 
                  ? "border-green-100 bg-green-50/30 opacity-60 grayscale" 
                  : "border-transparent bg-muted/20 hover:border-primary/20 hover:bg-white hover:shadow-sm"
              )}
            >
              <div className="flex items-center gap-4">
                <Checkbox 
                  checked={task.status === 'completed'} 
                  onCheckedChange={() => toggleTask(task.id)}
                  className="rounded-full h-5 w-5 border-2 data-[state=checked]:bg-green-500 data-[state=checked]:border-green-500"
                />
                <div className="flex flex-col">
                  <span className={cn("text-sm font-bold tracking-tight", task.status === 'completed' && "line-through text-muted-foreground")}>
                    {task.title}
                  </span>
                  <div className="flex items-center gap-3 mt-1">
                    <span className={cn(
                      "text-[10px] flex items-center gap-1 font-bold uppercase tracking-wider",
                      isOverdue ? "text-destructive" : "text-muted-foreground"
                    )}>
                      <Clock className="h-3 w-3" /> {format(dueDate, "MMM d, yyyy")}
                    </span>
                    <span className="text-[10px] text-muted-foreground/60 uppercase font-black tracking-tighter">Role: {task.assignedRole}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {isOverdue && (
                  <Badge variant="destructive" className="h-5 px-2 text-[8px] uppercase font-black border-none animate-pulse">
                    Action Required
                  </Badge>
                )}
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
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
