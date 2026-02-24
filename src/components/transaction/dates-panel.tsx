
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { format, addDays } from "date-fns";
import { CalendarIcon, Clock, Save, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Transaction, Task } from "@/types";
import { toast } from "@/hooks/use-toast";
import { useFirestore, useAuth } from "@/firebase";
import { doc, updateDoc, collection, query, where, getDocs, writeBatch } from "firebase/firestore";

interface DatesPanelProps {
  transaction: Transaction;
}

export function DatesPanel({ transaction }: DatesPanelProps) {
  const db = useFirestore();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [dates, setDates] = useState({
    closingDate: transaction.closingDate ? new Date(transaction.closingDate) : null,
    dueDiligenceDeadline: transaction.dueDiligenceDeadline ? new Date(transaction.dueDiligenceDeadline) : null,
    earnestMoneyDeadline: transaction.earnestMoneyDeadline ? new Date(transaction.earnestMoneyDeadline) : null,
    appraisalDeadline: transaction.appraisalDeadline ? new Date(transaction.appraisalDeadline) : null,
    bindingDate: transaction.bindingDate ? new Date(transaction.bindingDate) : null,
  });

  const handleUpdate = async () => {
    if (!db || !user) return;
    setLoading(true);
    try {
      const txRef = doc(db, "transactions", transaction.id);
      
      const updates: any = {};
      Object.keys(dates).forEach(key => {
        const val = (dates as any)[key];
        if (val) updates[key] = val.toISOString();
      });

      await updateDoc(txRef, updates);

      // RECALCULATE TASKS logic
      const tasksQuery = query(collection(db, "tasks"), where("transactionId", "==", transaction.id));
      const tasksSnapshot = await getDocs(tasksQuery);
      
      const batch = writeBatch(db);
      tasksSnapshot.docs.forEach(taskDoc => {
        const task = taskDoc.data() as Task;
        if (task.offsetFromDate && task.status !== 'completed') {
          const refDate = (dates as any)[task.offsetFromDate.dateReference];
          if (refDate) {
            const newDueDate = addDays(new Date(refDate), task.offsetFromDate.offsetDays);
            batch.update(taskDoc.ref, { dueDate: newDueDate.toISOString() });
          }
        }
      });
      await batch.commit();

      toast({ title: "Dates updated", description: "Deadlines recalculated for all pending tasks." });
    } catch (e) {
      toast({ title: "Update failed", description: "Could not save changes.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { label: "Binding Date", key: "bindingDate" },
    { label: "Closing Date", key: "closingDate" },
    { label: "Due Diligence", key: "dueDiligenceDeadline" },
    { label: "Earnest Money", key: "earnestMoneyDeadline" },
    { label: "Appraisal", key: "appraisalDeadline" },
  ];

  return (
    <Card className="border-none shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 border-b">
        <CardTitle className="text-sm font-semibold flex items-center gap-2">
          <Clock className="h-4 w-4 text-primary" /> Critical Deadlines
        </CardTitle>
        <Button 
          size="sm" 
          variant="ghost" 
          className="h-8 text-xs text-primary" 
          onClick={handleUpdate}
          disabled={loading}
        >
          {loading ? <Loader2 className="h-3 w-3 animate-spin mr-1" /> : <Save className="mr-1 h-3 w-3" />} Update
        </Button>
      </CardHeader>
      <CardContent className="pt-6 space-y-6">
        <div className="grid gap-4">
          {fields.map((field) => (
            <div key={field.key} className="flex items-center justify-between group">
              <Label className="text-xs text-muted-foreground">{field.label}</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={cn(
                      "text-xs font-semibold h-8 hover:bg-muted px-2 transition-colors",
                      !(dates as any)[field.key] && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-3 w-3 text-muted-foreground" />
                    {(dates as any)[field.key] ? format((dates as any)[field.key], "MMM d, yyyy") : "Set date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="end">
                  <Calendar
                    mode="single"
                    selected={(dates as any)[field.key]}
                    onSelect={(d) => setDates(prev => ({ ...prev, [field.key]: d || null }))}
                  />
                </PopoverContent>
              </Popover>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
