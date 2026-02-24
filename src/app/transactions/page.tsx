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
  MapPin,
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

const MOCK_TRANSACTIONS = [
  { id: "TX-1", address: "123 Maple Avenue, Springfield, IL", type: "Financing", closing: "Oct 20, 2023", status: "active", client: "John Doe" },
  { id: "TX-2", address: "456 Oak Street, Springfield, IL", type: "Cash", closing: "Nov 05, 2023", status: "active", client: "Sarah Smith" },
  { id: "TX-3", address: "789 Pine Lane, Springfield, IL", type: "Financing", closing: "Oct 12, 2023", status: "closed", client: "Robert Hall" },
  { id: "TX-4", address: "101 Birch Road, Springfield, IL", type: "Other", closing: "Dec 15, 2023", status: "cancelled", client: "Emily White" },
  { id: "TX-5", address: "202 Cedar Way, Springfield, IL", type: "Financing", closing: "Nov 22, 2023", status: "active", client: "Michael Green" },
];

export default function TransactionsPage() {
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
          <Input placeholder="Search property address or client..." className="pl-10 bg-card border-none shadow-sm focus-visible:ring-1" />
        </div>
        <Button variant="outline" className="bg-card border-none shadow-sm">
          <Filter className="mr-2 h-4 w-4" /> Filter
        </Button>
      </div>

      <div className="rounded-xl border-none shadow-sm bg-card overflow-hidden">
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
            {MOCK_TRANSACTIONS.map((tx) => (
              <TableRow key={tx.id} className="group hover:bg-muted/20 transition-colors border-b border-border/50">
                <TableCell className="py-4 px-6">
                  <Link href={`/transactions/${tx.id}`} className="flex flex-col">
                    <span className="font-semibold text-sm group-hover:text-primary transition-colors">{tx.address}</span>
                    <span className="text-xs text-muted-foreground">{tx.client}</span>
                  </Link>
                </TableCell>
                <TableCell className="text-center">
                  <span className="text-xs font-medium px-2 py-1 bg-muted rounded-md">{tx.type}</span>
                </TableCell>
                <TableCell className="text-center font-medium text-xs">
                  {tx.closing}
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