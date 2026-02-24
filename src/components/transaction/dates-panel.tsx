
"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { format, addDays } from "date-fns";
import { CalendarIcon, Clock, RefreshCw, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Transaction, Task } from "@/types";
import { toast } from "@/hooks/use-toast";
import { useFirestore, useUser } from "@/firebase";
import { doc, updateDoc, collection, query, where, getDocs, writeBatch, addDoc } from "firebase/firestore";

interface DatesPanelProps {
  transaction: Transaction;
}

export function DatesPanel({ transaction }: DatesPanelProps) {
  const db = useFirestore();
  const { user } = useUser();
  const [loading, setLoading] = useState(false);
  const [dates, setDates] = useState({
    closingDate: transaction.closingDate ? new Date(transaction.closingDate) : null,
    dueDiligenceDeadline: transaction.dueDiligenceDeadline ? new Date(transaction.dueDiligenceDeadline) : null,
    earnestMoneyDeadline: transaction.earnestMoneyDeadline ? new Date(transaction.earnestMoneyDeadline) : null,
    appraisalDeadline: transaction.appraisalDeadline ? new Date(transaction.appraisalDeadline) : null,
    bindingDate: transaction.bindingDate ? new Date(transaction.bindingDate) : null,
    listingDate: transaction.listingDate ? new Date(transaction.listingDate) : null,
  });

  // Keep state in sync with transaction prop
  useEffect(() => {
    setDates({
      closingDate: transaction.closingDate ? new Date(transaction.closingDate) : null,
      dueDiligenceDeadline: transaction.dueDiligenceDeadline ? new Date(transaction.dueDiligenceDeadline) : null,
      earnestMoneyDeadline: transaction.earnestMoneyDeadline ? new Date(transaction.earnestMoneyDeadline) : null,
      appraisalDeadline: transaction.appraisalDeadline ? new Date(transaction.appraisalDeadline) : null,
      bindingDate: transaction.bindingDate ? new Date(transaction.bindingDate) : null,
      listingDate: transaction.listingDate ? new Date(transaction.listingDate) : null,
    });
  }, [transaction]);

  const handleUpdateAndRecalculate = async () => {
    if (!db || !user) return;
    setLoading(true);
    try {
      const txRef = doc(db, "transactions", transaction.id);
      
      const updates: any = {};
      Object.keys(dates).forEach(key => {
        const val = (dates as any)[key];
        if (val) updates[key] = val.toISOString();
      });

      // Update Transaction Dates
      await updateDoc(txRef, updates);

      // AUTOMATION: Recalculate relative task deadlines
      const tasksQuery = query(collection(db, "tasks"), where("transactionId", "==", transaction.id));
      const tasksSnapshot = await getDocs(tasksQuery);
      
      const batch = writeBatch(db);
      let updatedCount = 0;

      tasksSnapshot.docs.forEach(taskDoc => {
        const task = taskDoc.data() as Task;
        // Only shift pending tasks that have an offset defined
        if (task.offsetFromDate && task.status !== 'completed') {
          const refDate = (dates as any)[task.offsetFromDate.dateReference];
          if (refDate) {
            const newDueDate = addDays(new Date(refDate), task.offsetFromDate.offsetDays);
            batch.update(taskDoc.ref, { dueDate: newDueDate.toISOString() });
            updatedCount++;
          }
        }
      });
      
      await batch.commit();

      // Log Activity
      await addDoc(collection(db, "activities"), {
        transactionId: transaction.id,
        type: "system",
        description: `Critical dates updated. ${updatedCount} task deadlines recalculated.`,
        createdBy: user.uid,
        createdAt: new Date().toISOString(),
      });

      toast({ title: "Timeline Synced", description: `Updated ${updatedCount} relative task deadlines.` });
    } catch (e) {
      toast({ title: "Sync failed", description: "Database communication error.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { label: "Listing Date", key: "listingDate" },
    { label: "Binding Date", key: "bindingDate" },
    { label: "Due Diligence", key: "dueDiligenceDeadline" },
    { label: "Earnest Money", key: "earnestMoneyDeadline" },
    { label: "Appraisal", key: "appraisalDeadline" },
    { label: "Closing Date", key: "closingDate" },
  ];

  return (
    <Card className="border-none shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 border-b">
        <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
          <Clock className="h-3.5 w-3.5 text-primary" /> Critical Dates
        </CardTitle>
        <Button 
          size="sm" 
          variant="ghost" 
          className="h-8 text-xs font-bold text-primary hover:bg-primary/5" 
          onClick={handleUpdateAndRecalculate}
          disabled={loading}
        >
          {loading ? <Loader2 className="h-3 w-3 animate-spin mr-1" /> : <RefreshCw className="mr-1 h-3 w-3" />} Sync Tasks
        </Button>
      </CardHeader>
      <CardContent className="pt-6 space-y-1">
        <div className="grid gap-2">
          {fields.map((field) => (
            <div key={field.key} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/30 transition-colors group">
              <Label className="text-[11px] font-bold uppercase text-muted-foreground">{field.label}</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={cn(
                      "text-xs font-black h-8 hover:bg-muted px-2 transition-colors",
                      !(dates as any)[field.key] && "text-muted-foreground font-normal"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-3 w-3 text-primary opacity-70" />
                    {(dates as any)[field.key] ? format((dates as any)[field.key], "MMM d, yyyy") : "TBD"}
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
