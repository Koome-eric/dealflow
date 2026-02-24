"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UserPlus, Search, Mail, Phone, MoreVertical } from "lucide-react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { searchContacts } from "@/lib/ghl";
import { GHLContact, Participant } from "@/types";

export function ParticipantsPanel() {
  const [participants, setParticipants] = useState<Partial<Participant>[]>([
    { id: '1', name: 'John Doe', role: 'Buyer', email: 'john@example.com', phone: '555-0123' },
    { id: '2', name: 'Agent Smith', role: 'Listing Agent', email: 'smith@homes.com', phone: '555-4567' },
  ]);

  const [search, setSearch] = useState("");
  const [ghlResults, setGhlResults] = useState<GHLContact[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (search.length > 2) {
      setLoading(true);
      searchContacts(search).then(res => {
        setGhlResults(res);
        setLoading(false);
      });
    } else {
      setGhlResults([]);
    }
  }, [search]);

  return (
    <Card className="border-none shadow-sm h-full">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 border-b">
        <CardTitle className="text-sm font-semibold">Participants</CardTitle>
        <Dialog>
          <DialogTrigger asChild>
            <Button size="sm" variant="ghost" className="h-8 text-xs text-primary">
              <UserPlus className="mr-1 h-3 w-3" /> Add
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Add Participant from GoHighLevel</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search GHL Contacts..." 
                  className="pl-10" 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="space-y-2 max-h-[300px] overflow-y-auto">
                {loading && <p className="text-center text-xs text-muted-foreground p-4">Searching GHL...</p>}
                {ghlResults.map((contact) => (
                  <div key={contact.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold">{contact.firstName} {contact.lastName}</span>
                      <span className="text-xs text-muted-foreground">{contact.email}</span>
                    </div>
                    <Button size="sm" variant="outline" className="h-7 text-[10px]">Add as Seller</Button>
                  </div>
                ))}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent className="pt-6 space-y-4">
        {participants.map((p) => (
          <div key={p.id} className="flex items-start justify-between group p-3 rounded-lg hover:bg-muted/30 transition-colors border border-transparent hover:border-border/50">
            <div className="flex gap-3">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                {p.name?.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold">{p.name}</span>
                  <Badge variant="outline" className="text-[10px] h-4 py-0 font-normal border-primary/20 bg-primary/5 text-primary">
                    {p.role}
                  </Badge>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <span className="flex items-center gap-1 text-[11px]"><Mail className="h-3 w-3" /> {p.email}</span>
                  <span className="flex items-center gap-1 text-[11px]"><Phone className="h-3 w-3" /> {p.phone}</span>
                </div>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}