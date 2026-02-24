
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, MoreVertical, Plus, Sparkles, Calendar as CalendarIcon, Trash2, Pencil, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { format, isPast, parseISO, startOfDay, addDays } from "date-fns";
import { toast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ParticipantRole } from "@/types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const INITIAL_TASKS = [
  { id: "task_1", title: "Review Earnest Money Receipt", dueDate: new Date().toISOString(), status: "pending", assignedRole: "Coordinator" as ParticipantRole },
  { id: "task_2", title: "Schedule Home Inspection", dueDate: addDays(new Date(), 2).toISOString(), status: "pending", assignedRole: "Buyer Agent" as ParticipantRole },
  { id: "task_3", title: "Order Appraisal", dueDate: addDays(new Date(), 5).toISOString(), status: "pending", assignedRole: "Listing Agent" as ParticipantRole },
  { id: "task_4", title: "Verify Title Commitment", dueDate: addDays(new Date(), 7).toISOString(), status: "pending", assignedRole: "Attorney" as ParticipantRole },
];

const ROLES: ParticipantRole[] = ['Seller', 'Buyer', 'Listing Agent', 'Buyer Agent', 'Attorney', 'Coordinator'];

export function TaskList({ transactionId }: { transactionId: string }) {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [newTask, setNewTask] = useState({
    title: "",
    assignedRole: "Coordinator" as ParticipantRole,
    dueDate: new Date(),
  });

  const toggleTask = (taskId: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        const newStatus = t.status === 'completed' ? 'pending' : 'completed';
        if (newStatus === 'completed') {
          toast({ 
            title: "Milestone Logged", 
            description: `"${t.title}" completed. Event added to Activity Timeline.` 
          });
        }
        return { ...t, status: newStatus };
      }
      return t;
    }));
  };

  const handleAddTask = () => {
    if (!newTask.title) {
      toast({ title: "Title required", variant: "destructive" });
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const task = {
        id: `task_${Date.now()}`,
        title: newTask.title,
        dueDate: newTask.dueDate.toISOString(),
        status: "pending" as const,
        assignedRole: newTask.assignedRole
      };
      setTasks(prev => [...prev, task]);
      setIsAddOpen(false);
      setNewTask({ title: "", assignedRole: "Coordinator", dueDate: new Date() });
      setLoading(false);
      toast({ title: "Task Logged", description: "New milestone added to the timeline." });
    }, 600);
  };

  const handleUpdateTask = () => {
    setLoading(true);
    setTimeout(() => {
      setTasks(prev => prev.map(t => t.id === editingTask.id ? editingTask : t));
      setIsEditOpen(false);
      setLoading(false);
      toast({ title: "Timeline Updated", description: "Task modifications have been logged." });
    }, 600);
  };

  const handleDeleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
    toast({ title: "Task Removed", description: "Timeline update: Task deleted.", variant: "destructive" });
  };

  const completedCount = tasks.filter(t => t.status === 'completed').length;
  const progress = tasks.length > 0 ? (completedCount / tasks.length) * 100 : 0;

  return (
    <Card className="border-none shadow-sm overflow-hidden bg-card transition-colors duration-300">
      <CardHeader className="flex flex-row items-center justify-between bg-muted/20 pb-6 px-4 md:px-6">
        <div className="space-y-2 flex-1">
          <CardTitle className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" /> Active Workflow
          </CardTitle>
          <div className="flex items-center gap-4">
            <Progress value={progress} className="h-1.5 w-full max-w-[200px]" />
            <span className="text-[10px] font-black text-foreground/70 uppercase tracking-tighter">
              {completedCount} / {tasks.length} Completed
            </span>
          </div>
        </div>

        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="h-8 px-4 rounded-full bg-primary hover:bg-primary/90 shadow-md shadow-primary/20 text-[10px] font-black uppercase tracking-widest">
              <Plus className="mr-2 h-3 w-3" /> Add Task
            </Button>
          </DialogTrigger>
          <DialogContent className="border-none shadow-2xl sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-primary font-black uppercase tracking-widest text-sm">
                <Plus className="h-4 w-4" /> Create Custom Milestone
              </DialogTitle>
            </DialogHeader>
            <div className="grid gap-6 py-4">
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase">Description</Label>
                <Input
                  placeholder="e.g. Schedule final walkthrough"
                  className="bg-muted/20 border-none h-11"
                  value={newTask.title}
                  onChange={(e) => setNewTask(prev => ({ ...prev, title: e.target.value }))}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase">Role</Label>
                  <Select
                    value={newTask.assignedRole}
                    onValueChange={(v) => setNewTask(prev => ({ ...prev, assignedRole: v as ParticipantRole }))}
                  >
                    <SelectTrigger className="bg-muted/20 border-none h-11">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {ROLES.map(role => (
                        <SelectItem key={role} value={role}>{role}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase">Target Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left font-normal bg-muted/20 border-none h-11">
                        <CalendarIcon className="mr-2 h-3 w-3 text-primary" />
                        {format(newTask.dueDate, "MMM d")}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={newTask.dueDate}
                        onSelect={(d) => d && setNewTask(prev => ({ ...prev, dueDate: d }))}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            </div>
            <DialogFooter className="border-t pt-4">
              <Button onClick={handleAddTask} disabled={loading} className="bg-primary hover:bg-primary/90 px-8 rounded-full font-black text-[10px] uppercase tracking-widest w-full sm:w-auto">
                {loading ? <Loader2 className="animate-spin" /> : "Save Milestone"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent className="pt-6 space-y-2 px-4 md:px-6">
        {tasks.map((task) => {
          const dueDate = parseISO(task.dueDate);
          const isOverdue = task.status !== 'completed' && isPast(startOfDay(dueDate)) && startOfDay(dueDate).getTime() !== startOfDay(new Date()).getTime();
          
          return (
            <div 
              key={task.id} 
              className={cn(
                "flex items-center justify-between p-4 rounded-xl border-2 transition-all group",
                task.status === 'completed' 
                  ? "border-green-100 bg-green-50/10 opacity-70 grayscale" 
                  : "border-transparent bg-muted/20 hover:border-primary/20 hover:bg-background hover:shadow-sm"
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
                      <Clock className="h-3 w-3" /> {format(dueDate, "MMM d")}
                    </span>
                    <span className="text-[10px] text-muted-foreground/60 uppercase font-black tracking-tighter">Role: {task.assignedRole}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {isOverdue && (
                  <Badge variant="destructive" className="h-5 px-2 text-[8px] uppercase font-black border-none animate-pulse">
                    Urgent
                  </Badge>
                )}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="p-1 border-none shadow-xl rounded-xl">
                    <DropdownMenuItem onClick={() => { setEditingTask(task); setIsEditOpen(true); }} className="rounded-lg gap-2">
                      <Pencil className="size-3" /> Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleDeleteTask(task.id)} className="rounded-lg gap-2 text-destructive font-bold">
                      <Trash2 className="size-3" /> Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          );
        })}
      </CardContent>

      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="border-none shadow-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-primary font-black uppercase tracking-widest text-sm">
              <Pencil className="h-4 w-4" /> Edit Milestone
            </DialogTitle>
          </DialogHeader>
          {editingTask && (
            <div className="grid gap-6 py-4">
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase text-muted-foreground">Description</Label>
                <Input
                  value={editingTask.title}
                  onChange={(e) => setEditingTask({ ...editingTask, title: e.target.value })}
                  className="bg-muted/20 border-none h-11"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase text-muted-foreground">Assigned Role</Label>
                  <Select
                    value={editingTask.assignedRole}
                    onValueChange={(v: any) => setEditingTask({ ...editingTask, assignedRole: v })}
                  >
                    <SelectTrigger className="bg-muted/20 border-none h-11">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {ROLES.map(role => <SelectItem key={role} value={role}>{role}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase text-muted-foreground">Target Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left font-normal bg-muted/20 border-none h-11">
                        <CalendarIcon className="mr-2 h-3 w-3 text-primary" />
                        {format(parseISO(editingTask.dueDate), "MMM d")}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={parseISO(editingTask.dueDate)}
                        onSelect={(d) => d && setEditingTask({ ...editingTask, dueDate: d.toISOString() })}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            </div>
          )}
          <DialogFooter className="border-t pt-4">
            <Button onClick={handleUpdateTask} disabled={loading} className="bg-primary hover:bg-primary/90 px-8 rounded-full font-black text-[10px] uppercase tracking-widest w-full sm:w-auto">
              {loading ? <Loader2 className="animate-spin" /> : "Update Milestone"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
