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
  Plus, 
  Filter, 
  MoreHorizontal, 
  ChevronRight,
  Calendar,
  Layers,
  ArrowRight,
  Trash2,
  Pencil
} from "lucide-react";
import Link from "next/link";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { format, addDays, parseISO, subDays } from "date-fns";
import { Progress } from "@/components/ui/progress";
import { toast } from "@/hooks/use-toast";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

const INITIAL_TRANSACTIONS = [
  { id: "tx_1", propertyAddress: "123 Elm Street, Springfield, IL", dealType: "financing", status: "active", closingDate: addDays(new Date(), 15).toISOString(), createdAt: subDays(new Date(), 5).toISOString(), progress: 65 },
  { id: "tx_2", propertyAddress: "456 Oak Avenue, Metropolis, NY", dealType: "cash", status: "active", closingDate: addDays(new Date(), 5).toISOString(), createdAt: subDays(new Date(), 10).toISOString(), progress: 90 },
  { id: "tx_3", propertyAddress: "789 Pine Road, Gotham City, NJ", dealType: "financing", status: "active", closingDate: addDays(new Date(), 25).toISOString(), createdAt: subDays(new Date(), 2).toISOString(), progress: 20 },
  { id: "tx_4", propertyAddress: "101 Maple Lane, Star City, WA", dealType: "financing", status: "closed", closingDate: subDays(new Date(), 2).toISOString(), createdAt: subDays(new Date(), 45).toISOString(), progress: 100 },
  { id: "tx_5", propertyAddress: "202 Birch Court, Central City, MO", dealType: "cash", status: "active", closingDate: addDays(new Date(), 12).toISOString(), createdAt: subDays(new Date(), 1).toISOString(), progress: 45 },
];

export default function TransactionsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);

  const filteredTransactions = useMemo(() => {
    return transactions.filter(tx => 
      tx.propertyAddress.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, transactions]);

  const handleDelete = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
    toast({ title: "Transaction Archived", variant: "destructive" });
  };

  const handleEdit = (id: string) => {
    toast({ title: "Redirecting...", description: "Opening edit interface for property details." });
  };

  return (
    <div className="p-4 md:p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-7xl mx-auto pb-20">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Active Portfolio</h2>
          <p className="text-sm text-muted-foreground">Comprehensive tracking of your real estate transaction pipeline.</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20 rounded-full px-6 h-11 w-full sm:w-auto" asChild>
          <Link href="/transactions/new">
            <Plus className="mr-2 h-4 w-4" /> Open New File
          </Link>
        </Button>
      </div>

      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
          <Input 
            placeholder="Search property address..." 
            className="pl-12 h-12 bg-card border-none shadow-sm focus-visible:ring-1 text-sm font-medium" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline" className="h-12 bg-card border-none shadow-sm rounded-xl px-6" onClick={() => toast({ title: "Filter Applied", description: "Filtering by Active Status only." })}>
          <Filter className="mr-2 h-4 w-4" /> Advance Filters
        </Button>
      </div>

      <div className="rounded-2xl border-none shadow-sm bg-card overflow-hidden">
        <ScrollArea className="w-full">
          <div className="min-w-[800px]">
            <Table>
              <TableHeader className="bg-muted/20">
                <TableRow className="hover:bg-transparent border-none h-14">
                  <TableHead className="px-8 font-black uppercase tracking-widest text-[10px]">Property Details</TableHead>
                  <TableHead className="font-black uppercase tracking-widest text-[10px] text-center">Structure</TableHead>
                  <TableHead className="font-black uppercase tracking-widest text-[10px] text-center">Milestone Status</TableHead>
                  <TableHead className="font-black uppercase tracking-widest text-[10px] text-center">Closing Target</TableHead>
                  <TableHead className="font-black uppercase tracking-widest text-[10px] text-center">File Status</TableHead>
                  <TableHead className="text-right pr-8"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTransactions.map((tx) => (
                  <TableRow key={tx.id} className="group hover:bg-muted/10 transition-colors border-b border-border/40 h-20">
                    <TableCell className="px-8">
                      <Link href={`/transactions/${tx.id}`} className="flex flex-col">
                        <span className="font-bold text-sm group-hover:text-primary transition-colors">{tx.propertyAddress}</span>
                        <span className="text-[10px] text-muted-foreground font-semibold uppercase tracking-tighter">Opened {format(parseISO(tx.createdAt), "MMM d, yyyy")}</span>
                      </Link>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className="text-[10px] font-black uppercase px-3 py-1 bg-muted rounded-full tracking-tighter">{tx.dealType}</span>
                    </TableCell>
                    <TableCell className="text-center min-w-[150px]">
                      <div className="flex flex-col items-center gap-1.5 px-4">
                        <Progress value={tx.progress} className="h-1.5 w-full" />
                        <span className="text-[9px] font-black text-muted-foreground uppercase">{tx.progress}% Complete</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-center font-black text-[11px] uppercase tracking-tighter">
                      {format(parseISO(tx.closingDate), "MMM d, yyyy")}
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge 
                        variant={tx.status === 'active' ? 'default' : tx.status === 'closed' ? 'secondary' : 'destructive'}
                        className="capitalize text-[9px] font-black px-4 py-1 rounded-full justify-center min-w-[80px] border-none tracking-widest"
                      >
                        {tx.status}
                      </Badge>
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
                              <Link href={`/transactions/${tx.id}`}>Workspace</Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleEdit(tx.id)} className="rounded-lg gap-2">
                              <Pencil className="size-3" /> Edit Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleDelete(tx.id)} className="rounded-lg gap-2 text-destructive font-bold">
                              <Trash2 className="size-3" /> Archive File
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                        <Link href={`/transactions/${tx.id}`} className="flex items-center justify-center h-9 w-9 bg-primary/5 rounded-full opacity-0 group-hover:opacity-100 transition-all text-primary">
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
