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
      <div className="bg-card border-b px-4 md:px-8 py-4 md:py-6 shrink-0 shadow-sm z-10 transition-colors duration-300">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex items-center gap-2 text-[10px] md:text-xs text-muted-foreground mb-1 md:mb-2">
            <Link href="/transactions" className="hover:text-primary flex items-center gap-1 transition-colors">
              <ArrowLeft className="h-3 w-3" /> Transactions
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="font-medium text-foreground">File #{id}</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex gap-3 md:gap-4">
              <div className="h-12 w-12 md:h-16 md:w-16 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0 border border-primary/20">
                <Building2 className="h-6 w-6 md:h-8 md:w-8" />
              </div>
              <div className="flex flex-col gap-0.5 md:gap-1">
                <div className="flex flex-wrap items-center gap-2 md:gap-3">
                  <h2 className="text-lg md:text-2xl font-bold tracking-tight">{DUMMY_TRANSACTION.propertyAddress}</h2>
                  <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-primary/20 capitalize font-semibold text-[10px] md:text-xs">
                    {DUMMY_TRANSACTION.status}
                  </Badge>
                </div>
                <div className="flex flex-wrap items-center gap-3 md:gap-4 text-[10px] md:text-sm text-muted-foreground font-medium">
                  <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-accent" /> Property File</span>
                  <span className="flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-primary" /> {DUMMY_TRANSACTION.dealType.toUpperCase()}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 md:gap-3">
              <Button onClick={handleShare} variant="outline" size="sm" className="bg-background border-none shadow-sm text-xs px-2 h-8 md:h-9 md:px-4"><Share2 className="md:mr-2 h-3 w-3 md:h-4 md:w-4" /> <span className="hidden md:inline">Share</span></Button>
              <Button onClick={handleManage} variant="outline" size="sm" className="bg-background border-none shadow-sm text-xs px-2 h-8 md:h-9 md:px-4"><Settings2 className="md:mr-2 h-3 w-3 md:h-4 md:w-4" /> <span className="hidden md:inline">Manage</span></Button>
            </div>
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1 bg-background/50">
        <div className="max-w-7xl mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 pb-20">
          
          {/* Main Column: Workflow, Docs, Timeline */}
          <div className="lg:col-span-8 space-y-6 md:space-y-8">
            <Tabs defaultValue="tasks" className="w-full">
              <ScrollArea className="w-full">
                <TabsList className="bg-card border shadow-sm p-1 rounded-lg h-12 inline-flex whitespace-nowrap">
                  <TabsTrigger value="tasks" className="px-4 md:px-6 data-[state=active]:bg-primary data-[state=active]:text-white text-xs md:text-sm">Workflow</TabsTrigger>
                  <TabsTrigger value="documents" className="px-4 md:px-6 data-[state=active]:bg-primary data-[state=active]:text-white text-xs md:text-sm">Documents</TabsTrigger>
                  <TabsTrigger value="timeline" className="px-4 md:px-6 data-[state=active]:bg-primary data-[state=active]:text-white text-xs md:text-sm">Timeline</TabsTrigger>
                </TabsList>
              </ScrollArea>
              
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

          {/* Sidebar: Dates, Participants, Email */}
          <div className="lg:col-span-4 space-y-6 md:space-y-8">
            <DatesPanel transaction={DUMMY_TRANSACTION as any} />
            <ParticipantsPanel transactionId={id} />
            <EmailPanel transactionId={id} />
          </div>

        </div>
      </ScrollArea>
    </div>
  );
}