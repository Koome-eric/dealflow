
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UserPlus, Mail, Phone, MoreVertical, Search, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

const INITIAL_PARTICIPANTS = [
  { id: "p1", name: "John Doe", email: "john@gmail.com", phone: "555-0101", role: "Buyer" },
  { id: "p2", name: "Jane Smith", email: "jane@remax.com", phone: "555-0102", role: "Listing Agent" },
  { id: "p3", name: "Robert Johnson", email: "robert@atty.com", phone: "555-0103", role: "Attorney" },
];

export function ParticipantsPanel({ transactionId }: { transactionId: string }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const handleAdd = () => {
    toast({ title: "GHL Selector", description: "This opens the GoHighLevel contact search interface." });
    setOpen(false);
  };

  return (
    <Card className="border-none shadow-sm bg-white overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between pb-4 border-b bg-muted/10">
        <CardTitle className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
          <Star className="h-3.5 w-3.5 text-primary" /> Key Contacts
        </CardTitle>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm" variant="ghost" className="h-8 rounded-full px-4 text-xs font-black uppercase tracking-widest text-primary hover:bg-primary/10 transition-colors">
              <UserPlus className="mr-2 h-3.5 w-3.5" /> Add
            </Button>
          </DialogTrigger>
          <DialogContent className="border-none shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-primary font-black uppercase tracking-widest">
                <Search className="h-5 w-5" /> GHL Contact Search
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-6 pt-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search your GHL contacts database..." 
                  className="pl-10 h-12 bg-muted/20 border-none font-medium"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Recent GHL Contacts</p>
                {[
                  { name: "Michael Scott", email: "michael@dundermifflin.com", phone: "555-0999" },
                  { name: "Pam Beesly", email: "pam@dundermifflin.com", phone: "555-0888" }
                ].map((c, i) => (
                  <div key={i} onClick={handleAdd} className="flex items-center justify-between p-4 rounded-xl bg-muted/20 hover:bg-primary/5 cursor-pointer border border-transparent hover:border-primary/20 transition-all">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center text-[10px] font-black text-primary border border-primary/10">{c.name.split(' ').map(n => n[0]).join('')}</div>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold">{c.name}</span>
                        <span className="text-[10px] text-muted-foreground">{c.email}</span>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-[9px] font-black uppercase">GHL Contact</Badge>
                  </div>
                ))}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent className="pt-6 space-y-3 px-4 pb-6">
        {INITIAL_PARTICIPANTS.map((p) => (
          <div key={p.id} className="flex items-start justify-between group p-3 rounded-xl hover:bg-muted/20 transition-all border border-transparent hover:border-border/50">
            <div className="flex gap-4">
              <div className="h-11 w-11 rounded-full bg-primary/10 flex items-center justify-center text-primary font-black text-xs border border-primary/5 group-hover:bg-primary group-hover:text-white transition-all">
                {p.name?.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black uppercase tracking-tight text-foreground/80">{p.name}</span>
                  <Badge variant="outline" className="text-[9px] h-4 py-0 font-black uppercase tracking-tighter border-primary/20 bg-white text-primary">
                    {p.role}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-muted-foreground/70">
                  <span className="flex items-center gap-1.5 text-[10px] font-bold"><Mail className="h-3 w-3 shrink-0" /> {p.email}</span>
                  <span className="flex items-center gap-1.5 text-[10px] font-bold"><Phone className="h-3 w-3 shrink-0" /> {p.phone}</span>
                </div>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground/30 hover:text-primary transition-colors">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
