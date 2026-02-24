
"use client";

import React, { use } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Building2, 
  MapPin, 
  Share2, 
  Settings2, 
  ArrowLeft,
  ChevronRight,
  ShieldCheck,
  History,
  Loader2,
  MoreVertical
} from "lucide-react";
import Link from "next/link";
import { DatesPanel } from "@/components/transaction/dates-panel";
import { ParticipantsPanel } from "@/components/transaction/participants-panel";
import { TaskList } from "@/components/transaction/task-list";
import { EmailPanel } from "@/components/transaction/email-panel";
import { DocumentsPanel } from "@/components/transaction/documents-panel";
import { ActivityTimeline } from "@/components/transaction/activity-timeline";
import { ScrollArea } from "@/components/ui/scroll-area";
import { addDays, subDays } from "date-fns";
import { toast } from "@/hooks/use-toast";

const DUMMY_TRANSACTION = {
  id: "tx_presentation",
  propertyAddress: "123 Elm Street, Springfield, IL",
  dealType: "financing",
  status: "active",
  listingDate: subDays(new Date(), 20).toISOString(),
  bindingDate: subDays(new Date(), 5).toISOString(),
  closingDate: addDays(new Date(), 30).toISOString(),
  dueDiligenceDeadline: addDays(new Date(), 10).toISOString(),
  earnestMoneyDeadline: addDays(new Date(), 3).toISOString(),
  appraisalDeadline: addDays(new Date(), 15).toISOString(),
  createdAt: subDays(new Date(), 21).toISOString(),
};

export default function TransactionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);

  const handleShare = () => {
    toast({ title: "Sharing Options", description: "Public workspace link copied to clipboard." });
  };

  const handleManage = () => {
    toast({ title: "Property Management", description: "Opening advanced property configuration..." });
  };

  return (
    <div className="flex flex-col h-full overflow-hidden animate-in fade-in duration-700">
      {/* HEADER */}
      <div className="bg-card border-b px-8 py-6 shrink-0 shadow-sm z-10">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
            <Link href="/transactions" className="hover:text-primary flex items-center gap-1 transition-colors">
              <ArrowLeft className="h-3 w-3" /> Transactions
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="font-medium text-foreground">File #{id}</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex gap-4">
              <div className="h-16 w-16 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0 border border-primary/20">
                <Building2 className="h-8 w-8" />
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-3">
                  <h2 className="text-2xl font-bold tracking-tight">{DUMMY_TRANSACTION.propertyAddress}</h2>
                  <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-primary/20 capitalize font-semibold">
                    {DUMMY_TRANSACTION.status}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground font-medium">
                  <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-accent" /> Property File</span>
                  <span className="flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-primary" /> {DUMMY_TRANSACTION.dealType.toUpperCase()}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button onClick={handleShare} variant="outline" size="sm" className="bg-background border-none shadow-sm"><Share2 className="mr-2 h-4 w-4" /> Share</Button>
              <Button onClick={handleManage} variant="outline" size="sm" className="bg-background border-none shadow-sm"><Settings2 className="mr-2 h-4 w-4" /> Manage</Button>
            </div>
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1 bg-background/50">
        <div className="max-w-7xl mx-auto p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 pb-20">
          
          {/* Left Column: Workflow, Docs, Timeline */}
          <div className="lg:col-span-8 space-y-8">
            <Tabs defaultValue="tasks" className="w-full">
              <TabsList className="bg-card border shadow-sm p-1 rounded-lg h-12">
                <TabsTrigger value="tasks" className="px-6 data-[state=active]:bg-primary data-[state=active]:text-white">Workflow</TabsTrigger>
                <TabsTrigger value="documents" className="px-6 data-[state=active]:bg-primary data-[state=active]:text-white">Documents</TabsTrigger>
                <TabsTrigger value="timeline" className="px-6 data-[state=active]:bg-primary data-[state=active]:text-white">Timeline</TabsTrigger>
              </TabsList>
              
              <TabsContent value="tasks" className="mt-6 space-y-8">
                <TaskList transactionId={id} />
              </TabsContent>

              <TabsContent value="documents" className="mt-6">
                <DocumentsPanel transactionId={id} />
              </TabsContent>

              <TabsContent value="timeline" className="mt-6">
                <ActivityTimeline transactionId={id} />
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Column: Side Panels */}
          <div className="lg:col-span-4 space-y-8">
            <DatesPanel transaction={DUMMY_TRANSACTION as any} />
            <ParticipantsPanel transactionId={id} />
            <EmailPanel transactionId={id} />
          </div>

        </div>
      </ScrollArea>
    </div>
  );
}
