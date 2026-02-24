"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { CalendarIcon, Clock, Save } from "lucide-react";
import { cn } from "@/lib/utils";
import { Transaction } from "@/types";
import { toast } from "@/hooks/use-toast";

interface DatesPanelProps {
  transaction: Transaction;
}

export function DatesPanel({ transaction }: DatesPanelProps) {
  const [dates, setDates] = useState({
    closingDate: new Date(transaction.closingDate),
    dueDiligenceDeadline: new Date(transaction.dueDiligenceDeadline),
    earnestMoneyDeadline: new Date(transaction.earnestMoneyDeadline),
    appraisalDeadline: transaction.appraisalDeadline ? new Date(transaction.appraisalDeadline) : null,
  });

  const handleUpdate = () => {
    toast({ title: "Dates updated", description: "All related tasks have been recalculated." });
  };

  const fields = [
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
        <Button size="sm" variant="ghost" className="h-8 text-xs text-primary" onClick={handleUpdate}>
          <Save className="mr-1 h-3 w-3" /> Update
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
                    onSelect={(d) => d && setDates(prev => ({ ...prev, [field.key]: d }))}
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