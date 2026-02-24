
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
import { CalendarIcon, Loader2, Sparkles, Home, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";
import { generateTransactionChecklist } from "@/ai/flows/generate-transaction-checklist-flow";
import { useFirestore, useAuth } from "@/firebase";
import { collection, doc, setDoc, serverTimestamp, addDoc } from "firebase/firestore";

export default function NewTransactionPage() {
  const router = useRouter();
  const db = useFirestore();
  const { user } = useAuth();
  
  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState("");
  const [dealType, setDealType] = useState<"cash" | "financing">("financing");
  const [propertyType, setPropertyType] = useState<"residential" | "commercial">("residential");
  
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

  const handleCreate = async () => {
    if (!address) {
      toast({ title: "Address required", description: "Please enter a property address.", variant: "destructive" });
      return;
    }

    if (!db || !user) {
      toast({ title: "Error", description: "System not ready. Please check connection.", variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      const txRef = doc(collection(db, "transactions"));
      const transactionId = txRef.id;

      const criticalDatesStrings = {
        listingDate: format(dates.listingDate, "yyyy-MM-dd"),
        bindingDate: format(dates.bindingDate, "yyyy-MM-dd"),
        closingDate: format(dates.closingDate, "yyyy-MM-dd"),
        dueDiligenceDeadline: format(dates.dueDiligenceDeadline, "yyyy-MM-dd"),
        earnestMoneyDeadline: format(dates.earnestMoneyDeadline, "yyyy-MM-dd"),
        appraisalDeadline: dates.appraisalDeadline ? format(dates.appraisalDeadline, "yyyy-MM-dd") : null,
      };

      // 1. Generate Checklist via AI
      const { tasks: aiTasks } = await generateTransactionChecklist({
        dealType,
        propertyType,
        transactionContext: `Standard ${propertyType} sale with ${dealType} for ${address}`,
        criticalDates: criticalDatesStrings,
      });

      // 2. Save Transaction
      setDoc(txRef, {
        propertyAddress: address,
        dealType,
        propertyType,
        listingDate: dates.listingDate.toISOString(),
        bindingDate: dates.bindingDate.toISOString(),
        closingDate: dates.closingDate.toISOString(),
        dueDiligenceDeadline: dates.dueDiligenceDeadline.toISOString(),
        earnestMoneyDeadline: dates.earnestMoneyDeadline.toISOString(),
        appraisalDeadline: dates.appraisalDeadline?.toISOString() || null,
        status: "active",
        createdBy: user.uid,
        createdAt: new Date().toISOString(),
      });

      // 3. Save AI Generated Tasks
      for (const task of aiTasks) {
        const refDate = (dates as any)[task.offsetFromDate.dateReference] || dates.bindingDate;
        const calculatedDueDate = addDays(new Date(refDate), task.offsetFromDate.offsetDays);
        
        addDoc(collection(db, "tasks"), {
          transactionId,
          title: task.title,
          description: task.description,
          dueDate: calculatedDueDate.toISOString(),
          status: "pending",
          assignedRole: task.assignedRole,
          offsetFromDate: task.offsetFromDate,
          createdAt: new Date().toISOString(),
        });
      }

      // 4. Log Activity
      addDoc(collection(db, "activities"), {
        transactionId,
        type: "system",
        description: `Transaction created and AI checklist generated for ${address}`,
        createdBy: user.uid,
        createdAt: new Date().toISOString(),
      });

      toast({ title: "Success", description: "Transaction created and checklist generated." });
      router.push(`/transactions/${transactionId}`);
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: "Failed to create transaction.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-1">
        <h2 className="text-3xl font-bold tracking-tight">Create New Transaction</h2>
        <p className="text-muted-foreground">Start a new listing or contract file and initialize workflows.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Home className="h-5 w-5 text-primary" /> Property Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="address">Property Address</Label>
                <Input 
                  id="address" 
                  placeholder="123 Main St, City, State, Zip" 
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Deal Type</Label>
                  <Select value={dealType} onValueChange={(v: any) => setDealType(v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cash">Cash</SelectItem>
                      <SelectItem value="financing">Financing</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Property Type</Label>
                  <Select value={propertyType} onValueChange={(v: any) => setPropertyType(v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="residential">Residential</SelectItem>
                      <SelectItem value="commercial">Commercial</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" /> Critical Dates
              </CardTitle>
              <CardDescription>Tasks will be calculated relative to these dates.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-6">
              {[
                { label: "Listing Date", key: "listingDate" },
                { label: "Binding Date", key: "bindingDate" },
                { label: "Closing Date", key: "closingDate" },
                { label: "Due Diligence Deadline", key: "dueDiligenceDeadline" },
                { label: "Earnest Money Deadline", key: "earnestMoneyDeadline" },
                { label: "Appraisal Deadline (Optional)", key: "appraisalDeadline" },
              ].map((field) => (
                <div key={field.key} className="space-y-2">
                  <Label>{field.label}</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !(dates as any)[field.key] && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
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

        <div className="space-y-6">
          <Card className="border-none shadow-sm bg-primary/5 border border-primary/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-primary">
                <Sparkles className="h-5 w-5" /> Smart Workflow
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm space-y-4">
              <p>Our AI will automatically generate a custom task checklist based on your deal type and critical dates.</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary font-medium">
                  <div className="size-1.5 rounded-full bg-primary" />
                  12-15 generated tasks
                </div>
                <div className="flex items-center gap-2 text-primary font-medium">
                  <div className="size-1.5 rounded-full bg-primary" />
                  Role-based assignments
                </div>
                <div className="flex items-center gap-2 text-primary font-medium">
                  <div className="size-1.5 rounded-full bg-primary" />
                  Dynamic date tracking
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                onClick={handleCreate} 
                className="w-full bg-primary" 
                disabled={loading}
              >
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Generate Transaction"}
              </Button>
            </CardFooter>
          </Card>

          <Button variant="ghost" onClick={() => router.back()} className="w-full">
            Cancel and Return
          </Button>
        </div>
      </div>
    </div>
  );
}
