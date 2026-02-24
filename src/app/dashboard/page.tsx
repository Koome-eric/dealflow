import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Activity as ActivityIcon, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  Home, 
  ArrowUpRight 
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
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
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">+2 from last month</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-none bg-card/50 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Closings This Month</CardTitle>
            <Calendar className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <p className="text-xs text-muted-foreground">Next closing: Oct 15</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-none bg-card/50 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tasks Due Today</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">3 high priority</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-none bg-card/50 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue Tasks</CardTitle>
            <Clock className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">Action required</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4 shadow-sm border-none bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>You have 12 active deals in progress.</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/transactions">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { address: "123 Maple Avenue", client: "John Doe", date: "Oct 20", status: "Due Diligence" },
                { address: "456 Oak Street", client: "Sarah Smith", date: "Nov 5", status: "Binding" },
                { address: "789 Pine Lane", client: "Robert Hall", date: "Oct 12", status: "Closing" },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-lg border border-border/50 bg-background/50 hover:bg-background transition-colors cursor-pointer group">
                  <div className="flex flex-col">
                    <span className="font-semibold text-sm">{item.address}</span>
                    <span className="text-xs text-muted-foreground">{item.client} • {item.status}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right flex flex-col">
                      <span className="text-xs font-medium">Target Closing</span>
                      <span className="text-xs text-muted-foreground">{item.date}</span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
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
              {[
                { type: "task", user: "AA", desc: "Completed 'Send Welcome Email' for 123 Maple", time: "2h ago" },
                { type: "doc", user: "JD", desc: "Uploaded 'Signed Contract' for 456 Oak", time: "5h ago" },
                { type: "system", user: "DF", desc: "Generated task checklist for 789 Pine", time: "1d ago" },
                { type: "email", user: "AA", desc: "Sent 'Closing Reminder' to Sarah Smith", time: "1d ago" },
              ].map((activity, i) => (
                <div key={i} className="flex gap-4">
                  <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-[10px] font-bold shrink-0">
                    {activity.user}
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <p className="text-sm leading-tight text-foreground/90">{activity.desc}</p>
                    <span className="text-[10px] text-muted-foreground uppercase">{activity.time}</span>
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