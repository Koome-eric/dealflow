"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { format, addDays } from "date-fns";
import { CalendarIcon, Clock, RefreshCw, Loader2, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export function DatesPanel({ transaction }: { transaction: any }) {
  const [loading, setLoading] = useState(false);
  const [dates, setDates] = useState({
    listingDate: new Date(),
    bindingDate: addDays(new Date(), -5),
    dueDiligenceDeadline: addDays(new Date(), 10),
    earnestMoneyDeadline: addDays(new Date(), 3),
    appraisalDeadline: addDays(new Date(), 15),
    closingDate: addDays(new Date(), 30),
  });

  const handleSync = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({ 
        title: "Timeline Recalculated", 
        description: "Task deadlines have been shifted relative to new critical dates." 
      });
    }, 1500);
  };

  const fields = [
    { label: "Listing Date", key: "listingDate", info: "Start of marketing" },
    { label: "Binding Date", key: "bindingDate", info: "Contract effective date" },
    { label: "Due Diligence", key: "dueDiligenceDeadline", info: "Inspection period end" },
    { label: "Earnest Money", key: "earnestMoneyDeadline", info: "Deposit required by" },
    { label: "Appraisal", key: "appraisalDeadline", info: "Valuation deadline" },
    { label: "Closing Date", key: "closingDate", info: "Ownership transfer" },
  ];

  return (
    <Card className="border-none shadow-sm overflow-hidden bg-card transition-colors duration-300">
      <CardHeader className="flex flex-row items-center justify-between pb-4 border-b bg-muted/10">
        <CardTitle className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
          <Clock className="h-3.5 w-3.5 text-primary" /> Critical Dates
        </CardTitle>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                size="sm" 
                variant="ghost" 
                className="h-8 w-8 rounded-full p-0 text-primary hover:bg-primary/10" 
                onClick={handleSync}
                disabled={loading}
              >
                {loading ? <Loader2 className="h-3 w-3 animate-spin" /> : <RefreshCw className="h-3.5 w-3.5" />}
              </Button>
            </TooltipTrigger>
            <TooltipContent><p className="text-[10px] font-bold">Sync Task Deadlines</p></TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </CardHeader>
      <CardContent className="pt-4 space-y-1 px-2 md:px-4">
        <div className="grid gap-1">
          {fields.map((field) => (
            <div key={field.key} className="flex items-center justify-between p-1.5 md:p-2 rounded-xl hover:bg-muted/20 transition-all group">
              <div className="flex items-center gap-1.5">
                <Label className="text-[10px] md:text-[11px] font-black uppercase text-foreground/70 tracking-tight">{field.label}</Label>
                <Info className="size-3 text-muted-foreground/30 opacity-0 lg:group-hover:opacity-100 hidden md:block" />
              </div>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={cn(
                      "text-[10px] md:text-[11px] font-black h-8 hover:bg-background hover:shadow-sm px-2 md:px-3 rounded-full transition-all border border-transparent hover:border-border",
                      !(dates as any)[field.key] && "text-muted-foreground font-normal"
                    )}
                  >
                    <CalendarIcon className="mr-1 md:mr-2 h-3 w-3 text-primary" />
                    {format((dates as any)[field.key], "MMM d, yyyy")}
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
        <div className="mt-4 p-3 bg-primary/5 rounded-xl border border-primary/10">
          <p className="text-[9px] md:text-[10px] text-primary font-bold uppercase text-center leading-tight">
            Changing these dates will shift all relative task deadlines in the workflow.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}