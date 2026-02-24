"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, AlertTriangle, MoreVertical, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const MOCK_TASKS = [
  { id: '1', title: 'Verify Earnest Money Deposit', due: 'Oct 12', role: 'Coordinator', status: 'completed' },
  { id: '2', title: 'Schedule Home Inspection', due: 'Oct 15', role: 'Buyer Agent', status: 'pending' },
  { id: '3', title: 'Upload Title Commitment', due: 'Oct 10', role: 'Attorney', status: 'pending' },
  { id: '4', title: 'Request Termite Inspection', due: 'Oct 18', role: 'Coordinator', status: 'pending' },
  { id: '5', title: 'Confirm Appraisal Order', due: 'Oct 14', role: 'Coordinator', status: 'pending' },
];

export function TaskList() {
  const [tasks, setTasks] = useState(MOCK_TASKS);

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: t.status === 'completed' ? 'pending' : 'completed' } : t));
  };

  return (
    <Card className="border-none shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
        <div>
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-primary" /> Workflow Checklist
          </CardTitle>
          <CardDescription className="text-xs">
            {tasks.filter(t => t.status === 'completed').length} of {tasks.length} tasks completed
          </CardDescription>
        </div>
        <Button size="sm" variant="ghost" className="h-8 text-xs text-primary">
          <Plus className="mr-1 h-3 w-3" /> Custom Task
        </Button>
      </CardHeader>
      <CardContent className="pt-6 space-y-2">
        {tasks.sort((a, b) => a.status === 'completed' ? 1 : -1).map((task) => {
          const isOverdue = !task.status.includes('completed') && new Date(task.due) < new Date('Oct 14');
          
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
                  onCheckedChange={() => toggleTask(task.id)}
                  className="rounded-full h-5 w-5 border-2"
                />
                <div className="flex flex-col">
                  <span className={cn("text-sm font-medium", task.status === 'completed' && "line-through")}>
                    {task.title}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] text-muted-foreground flex items-center gap-1 font-medium">
                      <Clock className="h-3 w-3" /> Due {task.due}
                    </span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-tight">{task.role}</span>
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
      </CardContent>
    </Card>
  );
}