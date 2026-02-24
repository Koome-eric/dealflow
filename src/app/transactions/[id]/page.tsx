"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Building2, 
  MapPin, 
  Share2, 
  Download, 
  Settings2, 
  ArrowLeft,
  ChevronRight,
  ShieldCheck,
  History
} from "lucide-react";
import Link from "next/link";
import { DatesPanel } from "@/components/transaction/dates-panel";
import { ParticipantsPanel } from "@/components/transaction/participants-panel";
import { TaskList } from "@/components/transaction/task-list";
import { EmailPanel } from "@/components/transaction/email-panel";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TransactionDetailPage({ params }: { params: { id: string } }) {
  // Normally fetch data here. Mocking for UI.
  const transaction = {
    id: params.id,
    propertyAddress: "123 Maple Avenue, Springfield, IL 62701",
    dealType: "financing",
    status: "active",
    listingDate: "2023-10-01",
    bindingDate: "2023-10-15",
    closingDate: "2023-12-20",
    dueDiligenceDeadline: "2023-10-25",
    earnestMoneyDeadline: "2023-10-18",
  };

  return (
    <div className="flex flex-col h-full overflow-hidden animate-in fade-in duration-700">
      {/* SECTION A: Header */}
      <div className="bg-card border-b px-8 py-6 shrink-0 shadow-sm z-10">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
            <Link href="/transactions" className="hover:text-primary flex items-center gap-1 transition-colors">
              <ArrowLeft className="h-3 w-3" /> Transactions
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="font-medium text-foreground">File #{transaction.id}</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex gap-4">
              <div className="h-16 w-16 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0 border border-primary/20">
                <Building2 className="h-8 w-8" />
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-3">
                  <h2 className="text-2xl font-bold tracking-tight">{transaction.propertyAddress}</h2>
                  <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-primary/20 capitalize font-semibold">
                    {transaction.status}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground font-medium">
                  <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-accent" /> Sangamon County</span>
                  <span className="flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-primary" /> {transaction.dealType.toUpperCase()}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" className="bg-background border-none shadow-sm"><Share2 className="mr-2 h-4 w-4" /> Share</Button>
              <Button variant="outline" size="sm" className="bg-background border-none shadow-sm"><Settings2 className="mr-2 h-4 w-4" /> Manage</Button>
              <Button size="sm" className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20">Add Participant</Button>
            </div>
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1 bg-background/50">
        <div className="max-w-7xl mx-auto p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 pb-20">
          
          {/* Left Column: Workflow and Comms */}
          <div className="lg:col-span-8 space-y-8">
            <Tabs defaultValue="tasks" className="w-full">
              <TabsList className="bg-card border shadow-sm p-1 rounded-lg h-12">
                <TabsTrigger value="tasks" className="px-6 data-[state=active]:bg-primary data-[state=active]:text-white">Workflow</TabsTrigger>
                <TabsTrigger value="documents" className="px-6 data-[state=active]:bg-primary data-[state=active]:text-white">Documents</TabsTrigger>
                <TabsTrigger value="timeline" className="px-6 data-[state=active]:bg-primary data-[state=active]:text-white">Timeline</TabsTrigger>
              </TabsList>
              
              <TabsContent value="tasks" className="mt-6 space-y-8 animate-in slide-in-from-left-4 duration-500">
                <TaskList />
              </TabsContent>

              <TabsContent value="documents" className="mt-6 animate-in slide-in-from-left-4 duration-500">
                <Card className="border-none shadow-sm">
                  <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
                    <CardTitle className="text-sm font-semibold">Document Repository</CardTitle>
                    <Button size="sm" className="bg-accent hover:bg-accent/90"><Download className="mr-2 h-4 w-4" /> Upload</Button>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {['Executed Contract', 'Disclosure Package', 'Lead Paint Form', 'Repair Request'].map((doc, i) => (
                        <div key={i} className="flex flex-col items-center justify-center p-6 border rounded-xl hover:bg-muted/50 cursor-pointer transition-all border-dashed border-2">
                          <Building2 className="h-8 w-8 text-muted-foreground mb-3" />
                          <span className="text-xs font-semibold text-center">{doc}</span>
                          <span className="text-[10px] text-muted-foreground mt-1">PDF • 2.4 MB</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="timeline" className="mt-6 animate-in slide-in-from-left-4 duration-500">
                <Card className="border-none shadow-sm">
                  <CardHeader className="border-b pb-4">
                    <CardTitle className="text-sm font-semibold flex items-center gap-2">
                      <History className="h-4 w-4 text-primary" /> Activity Log
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-8">
                    <div className="relative space-y-8 before:absolute before:inset-0 before:ml-4 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-primary/20 before:via-primary/10 before:to-transparent">
                      {[
                        { title: "Task Completed", desc: "Verification of Earnest Money", time: "Oct 12, 10:24 AM", icon: "✅" },
                        { title: "Email Sent", desc: "Welcome Email to Sarah Smith", time: "Oct 11, 02:15 PM", icon: "📧" },
                        { title: "New Document", desc: "Signed Contract uploaded by Buyer Agent", time: "Oct 10, 09:30 AM", icon: "📄" },
                      ].map((item, i) => (
                        <div key={i} className="relative flex items-start pl-10 group">
                          <div className="absolute left-0 h-8 w-8 rounded-full bg-white border-2 border-primary/20 flex items-center justify-center text-xs shadow-sm z-10 group-hover:scale-110 transition-transform">
                            {item.icon}
                          </div>
                          <div className="flex flex-col">
                            <span className="text-sm font-bold text-foreground/80">{item.title}</span>
                            <span className="text-sm text-muted-foreground">{item.desc}</span>
                            <span className="text-[10px] uppercase font-bold text-muted-foreground/60 mt-1">{item.time}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Column: Deadlines, Participants, Smart Comms */}
          <div className="lg:col-span-4 space-y-8">
            <DatesPanel transaction={transaction as any} />
            <ParticipantsPanel />
            <EmailPanel transactionId={transaction.id} />
          </div>

        </div>
      </ScrollArea>
    </div>
  );
}