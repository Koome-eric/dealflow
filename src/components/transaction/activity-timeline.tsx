
"use client";

import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { History, Mail, FileText, Settings, StickyNote, Loader2 } from "lucide-react";
import { useCollection, useFirestore } from "@/firebase";
import { collection, query, where, orderBy } from "firebase/firestore";
import { Activity } from "@/types";
import { format, parseISO } from "date-fns";

const ICONS: Record<string, any> = {
  email: Mail,
  note: StickyNote,
  update: FileText,
  system: Settings,
};

export function ActivityTimeline({ transactionId }: { transactionId: string }) {
  const db = useFirestore();
  
  const activitiesQuery = useMemo(() => {
    if (!db) return null;
    return query(
      collection(db, "activities"), 
      where("transactionId", "==", transactionId),
      orderBy("createdAt", "desc")
    );
  }, [db, transactionId]);

  const { data: activities, loading } = useCollection<Activity>(activitiesQuery);

  if (loading) return <div className="p-8 text-center"><Loader2 className="animate-spin inline-block mr-2" /> Loading timeline...</div>;

  return (
    <Card className="border-none shadow-sm">
      <CardHeader className="border-b pb-4">
        <CardTitle className="text-sm font-semibold flex items-center gap-2">
          <History className="h-4 w-4 text-primary" /> Activity Log
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-8">
        <div className="relative space-y-8 before:absolute before:inset-0 before:ml-4 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-primary/20 before:via-primary/10 before:to-transparent">
          {activities?.map((item) => {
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
          {(!activities || activities.length === 0) && (
            <p className="text-center text-sm text-muted-foreground ml-10">No recent activity.</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
