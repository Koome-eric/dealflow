
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { History, Mail, FileText, Settings, StickyNote } from "lucide-react";
import { format, parseISO, subDays } from "date-fns";

const ICONS: Record<string, any> = {
  email: Mail,
  note: StickyNote,
  update: FileText,
  system: Settings,
};

const DUMMY_ACTIVITIES = [
  { id: "act_1", type: "email", description: "Sent 'Welcome Email' to John Doe (Buyer)", createdAt: subDays(new Date(), 1).toISOString() },
  { id: "act_2", type: "system", description: "Added Robert Johnson as Attorney", createdAt: subDays(new Date(), 2).toISOString() },
  { id: "act_3", type: "update", description: "Critical dates updated. 5 task deadlines recalculated.", createdAt: subDays(new Date(), 3).toISOString() },
  { id: "act_4", type: "system", description: "New transaction created with template: Seller Rep - Financing", createdAt: subDays(new Date(), 5).toISOString() },
];

export function ActivityTimeline({ transactionId }: { transactionId: string }) {
  return (
    <Card className="border-none shadow-sm">
      <CardHeader className="border-b pb-4">
        <CardTitle className="text-sm font-semibold flex items-center gap-2">
          <History className="h-4 w-4 text-primary" /> Activity Log
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-8">
        <div className="relative space-y-8 before:absolute before:inset-0 before:ml-4 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-primary/20 before:via-primary/10 before:to-transparent">
          {DUMMY_ACTIVITIES.map((item) => {
            const Icon = ICONS[item.type] || History;
            return (
              <div key={item.id} className="relative flex items-start pl-10 group">
                <div className="absolute left-0 h-8 w-8 rounded-full bg-white border-2 border-primary/20 flex items-center justify-center shadow-sm z-10 group-hover:scale-110 transition-transform">
                  <Icon className="h-4 w-4 text-primary" />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-foreground/80 capitalize">{item.type}</span>
                  <span className="text-sm text-muted-foreground">{item.description}</span>
                  <span className="text-[10px] uppercase font-bold text-muted-foreground/60 mt-1">
                    {format(parseISO(item.createdAt), "MMM d, h:mm a")}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
