
"use client";

import { useState, useEffect, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UserPlus, Search, Mail, Phone, MoreVertical, Loader2 } from "lucide-react";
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
import { GHLContact, Participant, ParticipantRole } from "@/types";
import { useCollection, useFirestore, useUser } from "@/firebase";
import { collection, query, where, addDoc } from "firebase/firestore";
import { toast } from "@/hooks/use-toast";

const ROLES: ParticipantRole[] = ["Buyer", "Seller", "Listing Agent", "Buyer Agent", "Attorney", "Coordinator"];

export function ParticipantsPanel({ transactionId }: { transactionId: string }) {
  const db = useFirestore();
  const { user } = useUser();
  
  const participantsQuery = useMemo(() => {
    if (!db) return null;
    return query(collection(db, "participants"), where("transactionId", "==", transactionId));
  }, [db, transactionId]);

  const { data: participants, loading: loadingParticipants } = useCollection<Participant>(participantsQuery);

  const [search, setSearch] = useState("");
  const [ghlResults, setGhlResults] = useState<GHLContact[]>([]);
  const [loadingGHL, setLoadingGHL] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (search.length > 2) {
        setLoadingGHL(true);
        searchContacts(search).then(res => {
          setGhlResults(res);
          setLoadingGHL(false);
        });
      } else {
        setGhlResults([]);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  const addParticipant = async (contact: GHLContact, role: ParticipantRole) => {
    if (!db || !user) return;
    try {
      await addDoc(collection(db, "participants"), {
        transactionId,
        ghlContactId: contact.id,
        name: `${contact.firstName} ${contact.lastName}`,
        email: contact.email,
        phone: contact.phone,
        role: role,
      });
      
      await addDoc(collection(db, "activities"), {
        transactionId,
        type: "system",
        description: `Added ${contact.firstName} ${contact.lastName} as ${role}`,
        createdBy: user.uid,
        createdAt: new Date().toISOString(),
      });

      toast({ title: "Participant added" });
      setOpen(false);
      setSearch("");
    } catch (e) {
      toast({ title: "Error", description: "Failed to add participant.", variant: "destructive" });
    }
  };

  return (
    <Card className="border-none shadow-sm h-full">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 border-b">
        <CardTitle className="text-sm font-semibold">Participants</CardTitle>
        <Dialog open={open} onOpenChange={setOpen}>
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
              <div className="space-y-2 max-h-[400px] overflow-y-auto">
                {loadingGHL && <p className="text-center text-xs text-muted-foreground p-4"><Loader2 className="animate-spin inline mr-2" /> Searching GHL...</p>}
                {ghlResults.map((contact) => (
                  <div key={contact.id} className="p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold">{contact.firstName} {contact.lastName}</span>
                        <span className="text-xs text-muted-foreground">{contact.email}</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {ROLES.map(role => (
                        <Button 
                          key={role} 
                          size="sm" 
                          variant="outline" 
                          className="h-7 text-[10px]" 
                          onClick={() => addParticipant(contact, role)}
                        >
                          As {role}
                        </Button>
                      ))}
                    </div>
                  </div>
                ))}
                {search.length > 2 && ghlResults.length === 0 && !loadingGHL && (
                  <p className="text-center text-xs text-muted-foreground p-4">No contacts found in GoHighLevel.</p>
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent className="pt-6 space-y-4">
        {loadingParticipants && <div className="text-center py-4"><Loader2 className="animate-spin inline mr-2" /> Loading...</div>}
        {participants?.map((p) => (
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
                  <span className="flex items-center gap-1 text-[11px] truncate max-w-[120px]"><Mail className="h-3 w-3 shrink-0" /> {p.email}</span>
                  <span className="flex items-center gap-1 text-[11px]"><Phone className="h-3 w-3 shrink-0" /> {p.phone}</span>
                </div>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        ))}
        {(!participants || participants.length === 0) && !loadingParticipants && (
          <p className="text-center py-4 text-xs text-muted-foreground">No participants linked. Add one from GHL.</p>
        )}
      </CardContent>
    </Card>
  );
}
