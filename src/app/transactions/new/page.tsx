"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format, addDays } from "date-fns";
import { CalendarIcon, Loader2, Sparkles, Home, FileText, ClipboardList } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

const TEMPLATES = [
  { id: 'seller-cash', name: 'Seller Rep - Cash Buyer', desc: 'Accelerated workflow for cash transactions' },
  { id: 'seller-finance', name: 'Seller Rep - Financing', desc: 'Standard workflow with mortgage milestones' },
  { id: 'buyer-cash', name: 'Buyer Rep - Cash Deal', desc: 'Buyer-side due diligence focus' },
  { id: 'buyer-finance', name: 'Buyer Rep - Financing', desc: 'Full buyer-side financing tracking' },
];

export default function NewTransactionPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState("seller-finance");
  
  const [dates, setDates] = useState({
    listingDate: new Date(),
    bindingDate: new Date(),
    closingDate: addDays(new Date(), 30),
    dueDiligenceDeadline: addDays(new Date(), 10),
    earnestMoneyDeadline: addDays(new Date(), 3),
    appraisalDeadline: null as Date | null,
  });

  const handleDateChange = (field: keyof typeof dates, value: Date | undefined) => {
    if (value) {
      setDates(prev => ({ ...prev, [field]: value }));
    }
  };

  const handleCreate = () => {
    if (!address) {
      toast({ title: "Address required", description: "Please enter a property address.", variant: "destructive" });
      return;
    }

    setLoading(true);
    // Simulate instant creation for demo
    setTimeout(() => {
      toast({ title: "Success", description: "Transaction ready (Demo Mode)." });
      router.push(`/transactions/demo_tx_id`);
    }, 800);
  };

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Open New File</h2>
        <p className="text-sm text-muted-foreground">Initialize property details and apply a workflow template.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <Home className="h-4 w-4" /> Property Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="address">Full Property Address</Label>
                <Input 
                  id="address" 
                  placeholder="123 Main St, Springfield, IL" 
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="bg-muted/30"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <ClipboardList className="h-4 w-4" /> Select Workflow Template
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {TEMPLATES.map((t) => (
                  <div 
                    key={t.id}
                    onClick={() => setSelectedTemplate(t.id)}
                    className={cn(
                      "p-4 rounded-xl border-2 transition-all cursor-pointer hover:bg-muted/50",
                      selectedTemplate === t.id ? "border-primary bg-primary/5 shadow-md" : "border-border/50 bg-card"
                    )}
                  >
                    <div className="flex flex-col gap-1">
                      <span className="font-bold text-sm">{t.name}</span>
                      <span className="text-xs text-muted-foreground">{t.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <FileText className="h-4 w-4" /> Key Contract Dates
              </CardTitle>
              <CardDescription className="text-xs">Task deadlines will pivot around these entries.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { label: "Listing Date", key: "listingDate" },
                { label: "Binding Date", key: "bindingDate" },
                { label: "Closing Date", key: "closingDate" },
                { label: "Due Diligence Deadline", key: "dueDiligenceDeadline" },
                { label: "Earnest Money Deadline", key: "earnestMoneyDeadline" },
                { label: "Appraisal Deadline", key: "appraisalDeadline" },
              ].map((field) => (
                <div key={field.key} className="space-y-2">
                  <Label className="text-xs font-semibold">{field.label}</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal bg-muted/20",
                          !(dates as any)[field.key] && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4 text-primary" />
                        {(dates as any)[field.key] ? format((dates as any)[field.key], "PPP") : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={(dates as any)[field.key]}
                        onSelect={(v) => handleDateChange(field.key as any, v)}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <Card className="border-none shadow-sm bg-primary/5 border border-primary/10 sticky top-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-primary text-lg">
                <Sparkles className="h-5 w-5" /> Automation Ready
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm space-y-4">
              <p className="text-muted-foreground">Confirming these details will trigger the following automated steps:</p>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="mt-1 bg-primary/20 rounded-full p-1"><Sparkles className="size-3 text-primary" /></div>
                  <div className="flex flex-col">
                    <span className="font-bold">Checklist Generation</span>
                    <span className="text-[11px] text-muted-foreground">Tasks based on the {selectedTemplate.split('-')[1]} model.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 bg-primary/20 rounded-full p-1"><CalendarIcon className="size-3 text-primary" /></div>
                  <div className="flex flex-col">
                    <span className="font-bold">Deadline Logic</span>
                    <span className="text-[11px] text-muted-foreground">All tasks assigned relative to Closing and Binding dates.</span>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                onClick={handleCreate} 
                className="w-full bg-primary h-12 text-md font-semibold" 
                disabled={loading}
              >
                {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : "Start Transaction"}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
