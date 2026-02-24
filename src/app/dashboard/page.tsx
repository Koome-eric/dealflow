
"use client";

import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Activity as ActivityIcon, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  Home, 
  ArrowUpRight,
  Loader2 
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useCollection, useFirestore } from "@/firebase";
import { collection, query, where, orderBy, limit } from "firebase/firestore";
import { Transaction, Task, Activity } from "@/types";
import { format, isWithinInterval, addDays, parseISO } from "date-fns";

export default function DashboardPage() {
  const db = useFirestore();

  const txQuery = useMemo(() => db ? query(collection(db, "transactions")) : null, [db]);
  const tasksQuery = useMemo(() => db ? query(collection(db, "tasks"), where("status", "==", "pending")) : null, [db]);
  const recentActivitiesQuery = useMemo(() => 
    db ? query(collection(db, "activities"), orderBy("createdAt", "desc"), limit(5)) : null, 
  [db]);

  const { data: transactions, loading: loadingTx } = useCollection<Transaction>(txQuery);
  const { data: tasks, loading: loadingTasks } = useCollection<Task>(tasksQuery);
  const { data: activities, loading: loadingActivities } = useCollection<Activity>(recentActivitiesQuery);

  const stats = useMemo(() => {
    if (!transactions || !tasks) return { active: 0, closings: 0, dueToday: 0, overdue: 0 };
    
    const now = new Date();
    const thirtyDaysFromNow = addDays(now, 30);
    
    return {
      active: transactions.filter(t => t.status === 'active').length,
      closings: transactions.filter(t => {
        const closing = parseISO(t.closingDate);
        return t.status === 'active' && isWithinInterval(closing, { start: now, end: thirtyDaysFromNow });
      }).length,
      dueToday: tasks.filter(t => {
        const due = parseISO(t.dueDate);
        return due.toDateString() === now.toDateString();
      }).length,
      overdue: tasks.filter(t => parseISO(t.dueDate) < now).length,
    };
  }, [transactions, tasks]);

  if (loadingTx || loadingTasks) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-1">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground">Welcome back! Here's an overview of your current transaction portfolio.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="shadow-sm border-none bg-card/50 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Transactions</CardTitle>
            <Home className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.active}</div>
            <p className="text-xs text-muted-foreground">In progress files</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-none bg-card/50 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Closings Next 30 Days</CardTitle>
            <Calendar className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.closings}</div>
            <p className="text-xs text-muted-foreground">Scheduled deadlines</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-none bg-card/50 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tasks Due Today</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.dueToday}</div>
            <p className="text-xs text-muted-foreground">Requires attention</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-none bg-card/50 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue Tasks</CardTitle>
            <Clock className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.overdue}</div>
            <p className="text-xs text-muted-foreground">Action required</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4 shadow-sm border-none bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>Your latest 5 active deals.</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/transactions">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {transactions?.slice(0, 5).map((item) => (
                <Link key={item.id} href={`/transactions/${item.id}`}>
                  <div className="flex items-center justify-between p-4 rounded-lg border border-border/50 bg-background/50 hover:bg-background transition-colors cursor-pointer group mb-2">
                    <div className="flex flex-col">
                      <span className="font-semibold text-sm">{item.propertyAddress}</span>
                      <span className="text-xs text-muted-foreground uppercase">{item.dealType} • {item.status}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right flex flex-col">
                        <span className="text-xs font-medium">Closing</span>
                        <span className="text-xs text-muted-foreground">
                          {item.closingDate ? format(parseISO(item.closingDate), "MMM d") : "TBD"}
                        </span>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                </Link>
              ))}
              {(!transactions || transactions.length === 0) && (
                <p className="text-center py-12 text-sm text-muted-foreground">No transactions found. Create your first deal!</p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3 shadow-sm border-none bg-card/50">
          <CardHeader>
            <CardTitle>Activity Timeline</CardTitle>
            <CardDescription>Latest updates from your workspace.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {activities?.map((activity) => (
                <div key={activity.id} className="flex gap-4">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold shrink-0 text-primary uppercase">
                    {activity.type.substring(0, 2)}
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <p className="text-sm leading-tight text-foreground/90">{activity.description}</p>
                    <span className="text-[10px] text-muted-foreground uppercase">
                      {format(parseISO(activity.createdAt), "MMM d, h:mm a")}
                    </span>
                  </div>
                </div>
              ))}
              {(!activities || activities.length === 0) && (
                <p className="text-center py-12 text-sm text-muted-foreground">No recent activity.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
