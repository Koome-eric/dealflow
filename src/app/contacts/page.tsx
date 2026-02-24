
"use client";

import { useMemo, useState } from "react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  Filter, 
  MoreHorizontal, 
  ArrowRight,
  User,
  ExternalLink,
  MessageSquare
} from "lucide-react";
import Link from "next/link";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { toast } from "@/hooks/use-toast";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

// Mock data specifically for relationship intelligence presentation
const MOCK_CONTACTS_WITH_INTEL = [
  { id: "ghl_1", name: "John Doe", email: "john@example.com", phone: "555-0101", roles: ["Buyer", "Seller"], activeTransactions: 2, lastActivity: "2 hours ago" },
  { id: "ghl_2", name: "Jane Smith", email: "jane@remax.com", phone: "555-0102", roles: ["Listing Agent"], activeTransactions: 5, lastActivity: "1 day ago" },
  { id: "ghl_3", name: "Robert Johnson", email: "robert@atty.com", phone: "555-0103", roles: ["Attorney"], activeTransactions: 3, lastActivity: "15 mins ago" },
  { id: "ghl_4", name: "Michael Brown", email: "michael@brown.com", phone: "555-0104", roles: ["Seller"], activeTransactions: 1, lastActivity: "3 days ago" },
  { id: "ghl_5", name: "Sarah Connor", email: "sarah@skynet.com", phone: "555-1984", roles: ["Buyer Agent", "Coordinator"], activeTransactions: 4, lastActivity: "Just now" },
];

export default function ContactsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredContacts = useMemo(() => {
    return MOCK_CONTACTS_WITH_INTEL.filter(c => 
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const handleGHLView = (id: string) => {
    toast({ title: "Opening GHL", description: "Navigating to Contact Record in GoHighLevel CRM." });
  };

  return (
    <div className="p-4 md:p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-7xl mx-auto pb-20">
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Contact Intelligence</h2>
        <p className="text-sm text-muted-foreground">Unified relationship tracking and transaction involvement analytics.</p>
      </div>

      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
          <Input 
            placeholder="Search by name, email or phone..." 
            className="pl-12 h-12 bg-card border-none shadow-sm focus-visible:ring-1 text-sm font-medium" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline" className="h-12 bg-card border-none shadow-sm rounded-xl px-6" onClick={() => toast({ title: "Filter Applied", description: "Filtering by Active Relationships." })}>
          <Filter className="mr-2 h-4 w-4" /> Filter by Role
        </Button>
      </div>

      <div className="rounded-2xl border-none shadow-sm bg-card overflow-hidden">
        <ScrollArea className="w-full">
          <div className="min-w-[900px]">
            <Table>
              <TableHeader className="bg-muted/20">
                <TableRow className="hover:bg-transparent border-none h-14">
                  <TableHead className="px-8 font-black uppercase tracking-widest text-[10px]">Contact Details</TableHead>
                  <TableHead className="font-black uppercase tracking-widest text-[10px] text-center">Relationship Summary</TableHead>
                  <TableHead className="font-black uppercase tracking-widest text-[10px] text-center">Involvement</TableHead>
                  <TableHead className="font-black uppercase tracking-widest text-[10px] text-center">Last Pulse</TableHead>
                  <TableHead className="text-right pr-8"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredContacts.map((contact) => (
                  <TableRow key={contact.id} className="group hover:bg-muted/10 transition-colors border-b border-border/40 h-20">
                    <TableCell className="px-8">
                      <Link href={`/contacts/${contact.id}`} className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-black text-xs border border-primary/20 group-hover:bg-primary group-hover:text-white transition-all">
                          {contact.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-bold text-sm group-hover:text-primary transition-colors">{contact.name}</span>
                          <span className="text-[10px] text-muted-foreground font-semibold uppercase tracking-tighter">{contact.email}</span>
                        </div>
                      </Link>
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex flex-wrap justify-center gap-1.5">
                        {contact.roles.map(role => (
                          <Badge key={role} variant="outline" className="text-[8px] font-black uppercase px-2 py-0 h-4 border-primary/20 bg-primary/5 text-primary">
                            {role}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex flex-col items-center gap-0.5">
                        <span className="text-sm font-black">{contact.activeTransactions}</span>
                        <span className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Active Deals</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className="text-[10px] font-black uppercase text-muted-foreground">{contact.lastActivity}</span>
                    </TableCell>
                    <TableCell className="text-right pr-8">
                      <div className="flex items-center justify-end gap-3">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground/40 hover:text-primary hover:bg-primary/10 rounded-full">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="border-none shadow-xl rounded-xl p-1">
                            <DropdownMenuItem asChild className="rounded-lg gap-2">
                              <Link href={`/contacts/${contact.id}`}>View Intelligence</Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleGHLView(contact.id)} className="rounded-lg gap-2">
                              <ExternalLink className="size-3" /> GoHighLevel CRM
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => toast({ title: "Drafting Email..." })} className="rounded-lg gap-2">
                              <MessageSquare className="size-3" /> Quick Outreach
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                        <Link href={`/contacts/${contact.id}`} className="flex items-center justify-center h-9 w-9 bg-primary/5 rounded-full opacity-0 group-hover:opacity-100 transition-all text-primary">
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </div>
    </div>
  );
}
