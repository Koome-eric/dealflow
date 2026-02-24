"use client";

import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Activity as ActivityIcon, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  Home, 
  ArrowUpRight,
  TrendingUp,
  FileText
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { format, addDays, parseISO, subDays } from "date-fns";
import { Progress } from "@/components/ui/progress";

const DUMMY_TRANSACTIONS = [
  { id: "tx_1", propertyAddress: "123 Elm Street, Springfield, IL", dealType: "financing", status: "active", closingDate: addDays(new Date(), 15).toISOString(), createdAt: subDays(new Date(), 5).toISOString(), progress: 65 },
  { id: "tx_2", propertyAddress: "456 Oak Avenue, Metropolis, NY", dealType: "cash", status: "active", closingDate: addDays(new Date(), 5).toISOString(), createdAt: subDays(new Date(), 10).toISOString(), progress: 90 },
  { id: "tx_3", propertyAddress: "789 Pine Road, Gotham City, NJ", dealType: "financing", status: "active", closingDate: addDays(new Date(), 25).toISOString(), createdAt: subDays(new Date(), 2).toISOString(), progress: 20 },
  { id: "tx_4", propertyAddress: "101 Maple Lane, Star City, WA", dealType: "financing", status: "closed", closingDate: subDays(new Date(), 2).toISOString(), createdAt: subDays(new Date(), 45).toISOString(), progress: 100 },
];

const DUMMY_ACTIVITIES = [
  { id: "act_1", type: "email", description: "Sent 'Welcome Email' to John Doe (Buyer)", createdAt: new Date().toISOString() },
  { id: "act_2", type: "system", description: "New transaction created: 202 Birch Court", createdAt: subDays(new Date(), 1).toISOString() },
  { id: "act_3", type: "update", description: "Closing date pushed to Dec 20th", createdAt: subDays(new Date(), 2).toISOString() },
  { id: "act_4", type: "note", description: "Buyer requested early possession info", createdAt: subDays(new Date(), 3).toISOString() },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-7xl mx-auto pb-10">
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Executive Summary</h2>
        <p className="text-sm text-muted-foreground">Real-time overview of your transaction pipeline and upcoming milestones.</p>
      </div>

      <div className="grid gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { title: "Active Files", val: "12", sub: "+2 this week", icon: Home, color: "text-primary" },
          { title: "Closings (30d)", val: "5", sub: "$2.4M Volume", icon: TrendingUp, color: "text-accent" },
          { title: "Due Today", val: "3", sub: "Tasks remaining", icon: CheckCircle2, color: "text-green-500" },
          { title: "Overdue", val: "1", sub: "Immediate action", icon: Clock, color: "text-destructive" },
        ].map((stat, i) => (
          <Card key={i} className="shadow-sm border-none bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all cursor-default group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color} group-hover:scale-110 transition-transform`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.val}</div>
              <p className="text-xs text-muted-foreground">{stat.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-7">
        <Card className="lg:col-span-4 shadow-sm border-none bg-card/50">
          <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <CardTitle>Recent Files</CardTitle>
              <CardDescription>Monitor progress on your priority listings.</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild className="rounded-full px-4 w-full sm:w-auto">
              <Link href="/transactions">View Portfolio</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              {DUMMY_TRANSACTIONS.map((item) => (
                <Link key={item.id} href={`/transactions/${item.id}`}>
                  <div className="flex flex-col p-4 rounded-xl border border-transparent hover:border-border/50 hover:bg-background/50 transition-all cursor-pointer group mb-2">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex flex-col">
                        <span className="font-bold text-sm text-foreground/90 group-hover:text-primary transition-colors">{item.propertyAddress}</span>
                        <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">{item.dealType} • {item.status}</span>
                      </div>
                      <div className="text-right flex flex-col items-end gap-1">
                        <span className="text-[10px] font-bold text-muted-foreground uppercase">Closing</span>
                        <span className="text-xs font-black">
                          {format(parseISO(item.closingDate), "MMM d")}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Progress value={item.progress} className="h-1.5 flex-1" />
                      <span className="text-[10px] font-bold text-muted-foreground">{item.progress}%</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3 shadow-sm border-none bg-card/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ActivityIcon className="h-4 w-4 text-primary" /> Activity Stream
            </CardTitle>
            <CardDescription>Live updates from your team and workspace.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {DUMMY_ACTIVITIES.map((activity) => (
                <div key={activity.id} className="flex gap-4 group">
                  <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold shrink-0 text-primary border border-primary/10 group-hover:bg-primary group-hover:text-white transition-all">
                    {activity.type === 'email' ? <TrendingUp className="size-4" /> : <FileText className="size-4" />}
                  </div>
                  <div className="flex flex-col gap-0.5 border-b border-border/40 pb-4 w-full last:border-0">
                    <p className="text-sm font-medium leading-tight text-foreground/80">{activity.description}</p>
                    <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">
                      {format(parseISO(activity.createdAt), "MMM d, h:mm a")}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-4 text-xs font-bold text-muted-foreground hover:text-primary">
              View Full History
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
