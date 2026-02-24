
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
import { format, addDays, parseISO, subDays } from "date-fns";

// Dummy Data for Presentation
const DUMMY_TRANSACTIONS = [
  { id: "tx_1", propertyAddress: "123 Elm Street, Springfield, IL", dealType: "financing", status: "active", closingDate: addDays(new Date(), 15).toISOString(), createdAt: subDays(new Date(), 5).toISOString() },
  { id: "tx_2", propertyAddress: "456 Oak Avenue, Metropolis, NY", dealType: "cash", status: "active", closingDate: addDays(new Date(), 5).toISOString(), createdAt: subDays(new Date(), 10).toISOString() },
  { id: "tx_3", propertyAddress: "789 Pine Road, Gotham City, NJ", dealType: "financing", status: "active", closingDate: addDays(new Date(), 25).toISOString(), createdAt: subDays(new Date(), 2).toISOString() },
  { id: "tx_4", propertyAddress: "101 Maple Lane, Star City, WA", dealType: "financing", status: "closed", closingDate: subDays(new Date(), 2).toISOString(), createdAt: subDays(new Date(), 45).toISOString() },
  { id: "tx_5", propertyAddress: "202 Birch Court, Central City, MO", dealType: "cash", status: "active", closingDate: addDays(new Date(), 12).toISOString(), createdAt: subDays(new Date(), 1).toISOString() },
];

const DUMMY_TASKS = [
  { id: "task_1", title: "Review Earnest Money Receipt", dueDate: new Date().toISOString(), status: "pending", assignedRole: "Coordinator" },
  { id: "task_2", title: "Schedule Home Inspection", dueDate: subDays(new Date(), 1).toISOString(), status: "pending", assignedRole: "Buyer Agent" },
  { id: "task_3", title: "Order Appraisal", dueDate: addDays(new Date(), 2).toISOString(), status: "pending", assignedRole: "Listing Agent" },
];

const DUMMY_ACTIVITIES = [
  { id: "act_1", type: "email", description: "Sent 'Welcome Email' to John Doe (Buyer)", createdAt: subDays(new Date(), 1).toISOString() },
  { id: "act_2", type: "system", description: "New transaction created: 202 Birch Court", createdAt: subDays(new Date(), 1).toISOString() },
  { id: "act_3", type: "update", description: "Closing date pushed to Dec 20th", createdAt: subDays(new Date(), 2).toISOString() },
  { id: "act_4", type: "note", description: "Buyer requested early possession info", createdAt: subDays(new Date(), 3).toISOString() },
];

export default function DashboardPage() {
  const stats = {
    active: 4,
    closings: 3,
    dueToday: 1,
    overdue: 1,
  };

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
              {DUMMY_TRANSACTIONS.slice(0, 5).map((item) => (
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
                          {format(parseISO(item.closingDate), "MMM d")}
                        </span>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                </Link>
              ))}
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
              {DUMMY_ACTIVITIES.map((activity) => (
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
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
