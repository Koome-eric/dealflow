
"use client";

import React, { use, useState, useMemo } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  Users, 
  Mail, 
  Phone, 
  ExternalLink, 
  MessageSquare, 
  ArrowLeft,
  ChevronRight,
  TrendingUp,
  FileText,
  History,
  Building2,
  CheckCircle2,
  Clock,
  MoreVertical,
  Plus,
  StickyNote
} from "lucide-react";
import Link from "next/link";
import { ScrollArea } from "@/components/ui/scroll-area";
import { format, addDays, subDays, subHours } from "date-fns";
import { toast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";

// Simulation Logic: Intelligence Mapping
const MOCK_PARTICIPATION = [
  { id: "tx_1", propertyAddress: "123 Elm Street, Springfield, IL", dealType: "Financing", role: "Buyer", closingDate: addDays(new Date(), 15).toISOString(), status: "active" },
  { id: "tx_2", propertyAddress: "456 Oak Avenue, Metropolis, NY", dealType: "Cash", role: "Seller", closingDate: subDays(new Date(), 30).toISOString(), status: "closed" },
  { id: "tx_3", propertyAddress: "789 Pine Road, Gotham City, NJ", dealType: "Financing", role: "Buyer", closingDate: addDays(new Date(), 45).toISOString(), status: "active" },
];

const MOCK_TASKS = [
  { id: "t1", title: "Review Earnest Money Receipt", status: "pending", dueDate: addDays(new Date(), 2).toISOString(), role: "Buyer" },
  { id: "t2", title: "Sign Disclosure A", status: "completed", dueDate: subDays(new Date(), 1).toISOString(), role: "Seller" },
  { id: "t3", title: "Approve Inspection Report", status: "overdue", dueDate: subDays(new Date(), 2).toISOString(), role: "Buyer" },
];

const MOCK_ACTIVITY = [
  { id: "a1", type: "email", description: "Sent 'Draft Contract' to John Doe", date: subHours(new Date(), 3).toISOString() },
  { id: "a2", type: "note", description: "Internal: Contact prefers text for quick updates", date: subDays(new Date(), 1).toISOString() },
  { id: "a3", type: "system", description: "Contact linked to '123 Elm Street' as Buyer", date: subDays(new Date(), 5).toISOString() },
];

export default function ContactDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [loading, setLoading] = useState(false);

  const contactData = {
    id,
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "555-0101",
    ghlId: "ghl_123456789",
    tags: ["High Value", "Repeat Client"],
  };

  const roleSummary = useMemo(() => {
    const counts: Record<string, number> = {};
    MOCK_PARTICIPATION.forEach(p => {
      counts[p.role] = (counts[p.role] || 0) + 1;
    });
    return Object.entries(counts);
  }, []);

  return (
    <div className="flex flex-col h-full overflow-hidden animate-in fade-in duration-700">
      {/* HEADER */}
      <div className="bg-card border-b px-4 md:px-8 py-6 shrink-0 shadow-sm z-10 transition-colors duration-300">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex items-center gap-2 text-[10px] md:text-xs text-muted-foreground mb-1 md:mb-2">
            <Link href="/contacts" className="hover:text-primary flex items-center gap-1 transition-colors">
              <ArrowLeft className="h-3 w-3" /> Contacts
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="font-medium text-foreground">Intelligence Dashboard</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex gap-4">
              <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0 border border-primary/20">
                <Users className="h-8 w-8" />
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-2xl font-bold tracking-tight">{contactData.name}</h2>
                  <div className="flex gap-1">
                    {contactData.tags.map(tag => (
                      <Badge key={tag} className="bg-primary/10 text-primary hover:bg-primary/20 border-primary/20 font-black text-[9px] uppercase">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground font-medium">
                  <span className="flex items-center gap-1.5"><Mail className="h-3.5 w-3.5 text-accent" /> {contactData.email}</span>
                  <span className="flex items-center gap-1.5"><Phone className="h-3.5 w-3.5 text-primary" /> {contactData.phone}</span>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button onClick={() => toast({ title: "Opening GHL..." })} variant="outline" size="sm" className="bg-background border-none shadow-sm text-xs h-9 px-4">
                <ExternalLink className="mr-2 h-4 w-4" /> View in GHL
              </Button>
              <Button onClick={() => toast({ title: "Drafting outreach..." })} variant="outline" size="sm" className="bg-background border-none shadow-sm text-xs h-9 px-4">
                <MessageSquare className="mr-2 h-4 w-4" /> Send Email
              </Button>
              <Button onClick={() => toast({ title: "Add Note", description: "Opening note interface..." })} className="bg-primary text-xs h-9 px-4 rounded-full font-black uppercase tracking-widest">
                <Plus className="mr-2 h-4 w-4" /> Add Note
              </Button>
            </div>
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1 bg-background/50">
        <div className="max-w-7xl mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 pb-20">
          
          {/* Intelligence Column */}
          <div className="lg:col-span-8 space-y-8">
            {/* RELATIONSHIP SUMMARY */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card className="border-none shadow-sm bg-card border-l-4 border-l-primary">
                <CardHeader className="pb-2">
                  <CardTitle className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Historical Depth</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-4">
                    {roleSummary.map(([role, count]) => (
                      <div key={role} className="flex flex-col">
                        <span className="text-xl font-bold">{count}</span>
                        <span className="text-[10px] font-black uppercase text-muted-foreground tracking-tighter">{role} Role</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              <Card className="border-none shadow-sm bg-card border-l-4 border-l-accent">
                <CardHeader className="pb-2">
                  <CardTitle className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Engagement Index</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-xl font-bold">85%</span>
                    <span className="text-[10px] font-black uppercase text-muted-foreground tracking-tighter">Responsiveness</span>
                  </div>
                  <TrendingUp className="h-8 w-8 text-accent opacity-20" />
                </CardContent>
              </Card>
            </div>

            {/* LINKED TRANSACTIONS */}
            <Card className="border-none shadow-sm bg-card overflow-hidden">
              <CardHeader className="bg-muted/10 border-b">
                <CardTitle className="text-xs font-black uppercase tracking-widest flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-primary" /> Active & Historical Transactions
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-none bg-muted/5">
                        <TableHead className="text-[10px] font-black uppercase px-6">Property</TableHead>
                        <TableHead className="text-[10px] font-black uppercase text-center">Involvement</TableHead>
                        <TableHead className="text-[10px] font-black uppercase text-center">Closing</TableHead>
                        <TableHead className="text-[10px] font-black uppercase text-right px-6">Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {MOCK_PARTICIPATION.map((tx) => (
                        <TableRow key={tx.id} className="hover:bg-muted/10 transition-colors h-16 cursor-pointer" onClick={() => toast({ title: "Navigating to Property", description: tx.propertyAddress })}>
                          <TableCell className="px-6">
                            <div className="flex flex-col">
                              <span className="font-bold text-sm">{tx.propertyAddress}</span>
                              <span className="text-[10px] font-medium text-muted-foreground uppercase">{tx.dealType}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-center">
                            <Badge variant="outline" className="text-[9px] font-black uppercase border-primary/20 text-primary">{tx.role}</Badge>
                          </TableCell>
                          <TableCell className="text-center text-[11px] font-bold">
                            {format(new Date(tx.closingDate), "MMM d, yyyy")}
                          </TableCell>
                          <TableCell className="text-right px-6">
                            <Badge className={tx.status === 'active' ? 'bg-green-500' : 'bg-muted text-muted-foreground'}>{tx.status}</Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            {/* DOCUMENTS RELATED TO CONTACT */}
            <Card className="border-none shadow-sm bg-card">
              <CardHeader>
                <CardTitle className="text-xs font-black uppercase tracking-widest flex items-center gap-2">
                  <FileText className="h-4 w-4 text-primary" /> Integrated Documents
                </CardTitle>
                <CardDescription className="text-[10px] font-bold uppercase">Files associated with transactions involving this contact.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {['Purchase_Agreement_Signed.pdf', 'Seller_Disclosure_Form.pdf'].map((doc, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-dashed border-border/60 hover:border-primary/40 hover:bg-primary/5 transition-all group">
                      <div className="flex items-center gap-3">
                        <FileText className="h-5 w-5 text-primary" />
                        <span className="text-xs font-bold truncate max-w-[150px]">{doc}</span>
                      </div>
                      <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100"><TrendingUp className="h-4 w-4" /></Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Column */}
          <div className="lg:col-span-4 space-y-8">
            {/* TASK INVOLVEMENT */}
            <Card className="border-none shadow-sm bg-card">
              <CardHeader className="border-b bg-muted/10">
                <CardTitle className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary" /> Pending Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 space-y-3 px-4">
                {MOCK_TASKS.map(task => (
                  <div key={task.id} className="flex items-start gap-3 p-3 rounded-xl bg-muted/20 border border-transparent hover:border-border transition-all group">
                    <div className={task.status === 'completed' ? 'text-green-500' : 'text-primary'}>
                      {task.status === 'completed' ? <CheckCircle2 className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <span className={`text-[11px] font-bold ${task.status === 'completed' ? 'line-through opacity-50' : ''}`}>{task.title}</span>
                      <div className="flex items-center gap-2">
                        <span className={`text-[9px] font-black uppercase ${task.status === 'overdue' ? 'text-destructive' : 'text-muted-foreground'}`}>Due {format(new Date(task.dueDate), "MMM d")}</span>
                        <Badge className="text-[8px] font-black h-3.5 px-1 py-0 uppercase bg-primary/10 text-primary border-none">{task.role}</Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* ACTIVITY TIMELINE */}
            <Card className="border-none shadow-sm bg-card">
              <CardHeader className="border-b bg-muted/10">
                <CardTitle className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
                  <History className="h-3.5 w-3.5 text-primary" /> Relationship Activity
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 px-6">
                <div className="relative space-y-6 before:absolute before:inset-0 before:ml-2.5 before:-translate-x-px before:h-full before:w-0.5 before:bg-muted/30">
                  {MOCK_ACTIVITY.map((item) => (
                    <div key={item.id} className="relative flex items-start pl-8 group">
                      <div className="absolute left-0 h-5 w-5 rounded-full bg-background border flex items-center justify-center z-10">
                        {item.type === 'email' ? <Mail className="h-2.5 w-2.5 text-primary" /> : <StickyNote className="h-2.5 w-2.5 text-accent" />}
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[10px] font-black text-muted-foreground uppercase tracking-tighter">{format(new Date(item.date), "MMM d, h:mm a")}</span>
                        <p className="text-[11px] font-medium leading-snug">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

        </div>
      </ScrollArea>
    </div>
  );
}
