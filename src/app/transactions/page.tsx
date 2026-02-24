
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
  Layers
} from "lucide-react";
import Link from "next/link";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { format, addDays, parseISO, subDays } from "date-fns";

const DUMMY_TRANSACTIONS = [
  { id: "tx_1", propertyAddress: "123 Elm Street, Springfield, IL", dealType: "financing", status: "active", closingDate: addDays(new Date(), 15).toISOString(), createdAt: subDays(new Date(), 5).toISOString() },
  { id: "tx_2", propertyAddress: "456 Oak Avenue, Metropolis, NY", dealType: "cash", status: "active", closingDate: addDays(new Date(), 5).toISOString(), createdAt: subDays(new Date(), 10).toISOString() },
  { id: "tx_3", propertyAddress: "789 Pine Road, Gotham City, NJ", dealType: "financing", status: "active", closingDate: addDays(new Date(), 25).toISOString(), createdAt: subDays(new Date(), 2).toISOString() },
  { id: "tx_4", propertyAddress: "101 Maple Lane, Star City, WA", dealType: "financing", status: "closed", closingDate: subDays(new Date(), 2).toISOString(), createdAt: subDays(new Date(), 45).toISOString() },
  { id: "tx_5", propertyAddress: "202 Birch Court, Central City, MO", dealType: "cash", status: "active", closingDate: addDays(new Date(), 12).toISOString(), createdAt: subDays(new Date(), 1).toISOString() },
];

export default function TransactionsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTransactions = useMemo(() => {
    return DUMMY_TRANSACTIONS.filter(tx => 
      tx.propertyAddress.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h2 className="text-3xl font-bold tracking-tight">Transactions</h2>
          <p className="text-muted-foreground">Manage and track your active real estate pipeline.</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20" asChild>
          <Link href="/transactions/new">
            <Plus className="mr-2 h-4 w-4" /> New Transaction
          </Link>
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search property address..." 
            className="pl-10 bg-card border-none shadow-sm focus-visible:ring-1" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline" className="bg-card border-none shadow-sm">
          <Filter className="mr-2 h-4 w-4" /> Filter
        </Button>
      </div>

      <div className="rounded-xl border-none shadow-sm bg-card overflow-hidden min-h-[400px]">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow className="hover:bg-transparent border-none">
              <TableHead className="py-5 px-6 font-semibold">Property Address</TableHead>
              <TableHead className="font-semibold text-center"><div className="flex items-center justify-center gap-2"><Layers className="h-4 w-4 text-muted-foreground" /> Deal Type</div></TableHead>
              <TableHead className="font-semibold text-center"><div className="flex items-center justify-center gap-2"><Calendar className="h-4 w-4 text-muted-foreground" /> Closing Date</div></TableHead>
              <TableHead className="font-semibold text-center">Status</TableHead>
              <TableHead className="text-right pr-6"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTransactions.map((tx) => (
              <TableRow key={tx.id} className="group hover:bg-muted/20 transition-colors border-b border-border/50">
                <TableCell className="py-4 px-6">
                  <Link href={`/transactions/${tx.id}`} className="flex flex-col">
                    <span className="font-semibold text-sm group-hover:text-primary transition-colors">{tx.propertyAddress}</span>
                    <span className="text-xs text-muted-foreground">Created {format(parseISO(tx.createdAt), "MMM d, yyyy")}</span>
                  </Link>
                </TableCell>
                <TableCell className="text-center">
                  <span className="text-xs font-medium px-2 py-1 bg-muted rounded-md capitalize">{tx.dealType}</span>
                </TableCell>
                <TableCell className="text-center font-medium text-xs">
                  {format(parseISO(tx.closingDate), "MMM d, yyyy")}
                </TableCell>
                <TableCell className="text-center">
                  <Badge 
                    variant={tx.status === 'active' ? 'default' : tx.status === 'closed' ? 'secondary' : 'destructive'}
                    className="capitalize text-[10px] px-2 min-w-[70px] justify-center"
                  >
                    {tx.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right pr-6">
                  <div className="flex items-center justify-end gap-2">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/transactions/${tx.id}`}>View Details</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem>Edit Transaction</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">Archive</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                    <Link href={`/transactions/${tx.id}`}>
                      <ChevronRight className="h-4 w-4 text-muted-foreground/30 group-hover:text-primary transition-colors" />
                    </Link>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
