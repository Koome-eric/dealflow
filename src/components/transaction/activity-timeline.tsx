
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { History, Mail, FileText, Settings, StickyNote, CheckCircle2 } from "lucide-react";
import { format, parseISO, subDays, subHours } from "date-fns";
import { cn } from "@/lib/utils";

const ICONS: Record<string, any> = {
  email: Mail,
  note: StickyNote,
  update: FileText,
  system: Settings,
  task: CheckCircle2,
};

const DUMMY_ACTIVITIES = [
  { 
    id: "act_1", 
    type: "email", 
    description: "Sent 'Due Diligence Reminder' to Jane Smith (Buyer Agent)", 
    createdAt: subHours(new Date(), 2).toISOString() 
  },
  { 
    id: "act_5", 
    type: "note", 
    description: "Added internal note: 'Buyer requested a secondary inspection for the HVAC system.'", 
    createdAt: subHours(new Date(), 5).toISOString() 
  },
  { 
    id: "act_2", 
    type: "system", 
    description: "Added Robert Johnson as Attorney to the transaction file.", 
    createdAt: subDays(new Date(), 1).toISOString() 
  },
  { 
    id: "act_3", 
    type: "update", 
    description: "Closing Date updated to Dec 20, 2023. Relative task deadlines recalculated.", 
    createdAt: subDays(new Date(), 2).toISOString() 
  },
  { 
    id: "act_6", 
    type: "task", 
    description: "Completed milestone: 'Verify Earnest Money Deposit Receipt'", 
    createdAt: subDays(new Date(), 3).toISOString() 
  },
  { 
    id: "act_4", 
    type: "system", 
    description: "New transaction created using 'Seller Rep - Financing' template.", 
    createdAt: subDays(new Date(), 5).toISOString() 
  },
];

export function ActivityTimeline({ transactionId }: { transactionId: string }) {
  return (
    <Card className="border-none shadow-sm bg-card transition-colors duration-300">
      <CardHeader className="border-b pb-4 bg-muted/10">
        <CardTitle className="text-[11px] font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
          <History className="h-4 w-4 text-primary" /> Chronological Activity Log
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-8 px-4 md:px-8">
        <div className="relative space-y-8 before:absolute before:inset-0 before:ml-4 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-primary/30 before:via-primary/10 before:to-transparent">
          {DUMMY_ACTIVITIES.map((item) => {
            const Icon = ICONS[item.type] || History;
            return (
              <div key={item.id} className="relative flex items-start pl-10 group">
                <div className={cn(
                  "absolute left-0 h-8 w-8 rounded-full bg-background border-2 flex items-center justify-center shadow-sm z-10 group-hover:scale-110 transition-transform",
                  item.type === 'email' ? 'border-primary/40' : 
                  item.type === 'task' ? 'border-green-500/40' : 
                  'border-muted-foreground/20'
                )}>
                  <Icon className={cn(
                    "h-3.5 w-3.5",
                    item.type === 'email' ? 'text-primary' : 
                    item.type === 'task' ? 'text-green-500' : 
                    'text-muted-foreground'
                  )} />
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-primary/70">
                      {item.type}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-muted-foreground/30" />
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-tighter">
                      {format(parseISO(item.createdAt), "MMM d, h:mm a")}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-foreground/80 leading-snug">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
