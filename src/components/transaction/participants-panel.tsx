"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UserPlus, Mail, Phone, MoreVertical, Search, Star, Trash2, Pencil, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { ParticipantRole } from "@/types";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";

const INITIAL_PARTICIPANTS = [
  { id: "p1", name: "John Doe", email: "john@gmail.com", phone: "555-0101", role: "Buyer" as ParticipantRole },
  { id: "p2", name: "Jane Smith", email: "jane@remax.com", phone: "555-0102", role: "Listing Agent" as ParticipantRole },
  { id: "p3", name: "Robert Johnson", email: "robert@atty.com", phone: "555-0103", role: "Attorney" as ParticipantRole },
];

const ROLES: ParticipantRole[] = ['Seller', 'Buyer', 'Listing Agent', 'Buyer Agent', 'Attorney', 'Coordinator'];

export function ParticipantsPanel({ transactionId }: { transactionId: string }) {
  const [participants, setParticipants] = useState(INITIAL_PARTICIPANTS);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingParticipant, setEditingParticipant] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [newParticipant, setNewParticipant] = useState({
    name: "",
    email: "",
    phone: "",
    role: "Buyer" as ParticipantRole
  });

  const handleAdd = () => {
    if (!newParticipant.name || !newParticipant.email) {
      toast({ title: "Name and Email required", variant: "destructive" });
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const p = { ...newParticipant, id: `p_${Date.now()}` };
      setParticipants(prev => [...prev, p]);
      setIsAddOpen(false);
      setNewParticipant({ name: "", email: "", phone: "", role: "Buyer" });
      setLoading(false);
      toast({ title: "Participant Added", description: `${p.name} added to the transaction.` });
    }, 600);
  };

  const handleUpdate = () => {
    setLoading(true);
    setTimeout(() => {
      setParticipants(prev => prev.map(p => p.id === editingParticipant.id ? editingParticipant : p));
      setIsEditOpen(false);
      setLoading(false);
      toast({ title: "Participant Updated" });
    }, 600);
  };

  const handleDelete = (id: string) => {
    setParticipants(prev => prev.filter(p => p.id !== id));
    toast({ title: "Participant Removed", variant: "destructive" });
  };

  return (
    <Card className="border-none shadow-sm bg-card overflow-hidden transition-colors duration-300">
      <CardHeader className="flex flex-row items-center justify-between pb-4 border-b bg-muted/10">
        <CardTitle className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
          <Star className="h-3.5 w-3.5 text-primary" /> Key Contacts
        </CardTitle>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button size="sm" variant="ghost" className="h-8 rounded-full px-4 text-xs font-black uppercase tracking-widest text-primary hover:bg-primary/10 transition-colors">
              <UserPlus className="mr-2 h-3.5 w-3.5" /> Add
            </Button>
          </DialogTrigger>
          <DialogContent className="border-none shadow-2xl sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-primary font-black uppercase tracking-widest text-sm">
                <UserPlus className="h-4 w-4" /> Add New Participant
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase">Full Name</Label>
                <Input value={newParticipant.name} onChange={e => setNewParticipant(prev => ({...prev, name: e.target.value}))} placeholder="e.g. Sarah Connor" className="bg-muted/20 border-none" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase">Email Address</Label>
                  <Input value={newParticipant.email} onChange={e => setNewParticipant(prev => ({...prev, email: e.target.value}))} placeholder="sarah@example.com" className="bg-muted/20 border-none" />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase">Phone Number</Label>
                  <Input value={newParticipant.phone} onChange={e => setNewParticipant(prev => ({...prev, phone: e.target.value}))} placeholder="555-0100" className="bg-muted/20 border-none" />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase">Transaction Role</Label>
                <Select value={newParticipant.role} onValueChange={(v: any) => setNewParticipant(prev => ({...prev, role: v}))}>
                  <SelectTrigger className="bg-muted/20 border-none">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {ROLES.map(role => <SelectItem key={role} value={role}>{role}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter className="mt-4">
              <Button onClick={handleAdd} disabled={loading} className="w-full bg-primary font-black text-xs uppercase tracking-widest">
                {loading ? <Loader2 className="animate-spin" /> : "Link Participant"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent className="pt-6 space-y-3 px-2 md:px-4 pb-6">
        {participants.map((p) => (
          <div key={p.id} className="flex items-start justify-between group p-2.5 md:p-3 rounded-xl hover:bg-muted/20 transition-all border border-transparent hover:border-border/50">
            <div className="flex gap-3 md:gap-4">
              <div className="h-9 w-9 md:h-11 md:w-11 rounded-full bg-primary/10 flex items-center justify-center text-primary font-black text-[10px] md:text-xs border border-primary/5 group-hover:bg-primary group-hover:text-white transition-all">
                {p.name?.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="flex flex-col gap-0.5">
                <div className="flex flex-wrap items-center gap-1.5 md:gap-2">
                  <span className="text-[11px] md:text-xs font-black uppercase tracking-tight text-foreground/80">{p.name}</span>
                  <Badge variant="outline" className="text-[8px] h-3.5 py-0 font-black uppercase tracking-tighter border-primary/20 bg-background text-primary">
                    {p.role}
                  </Badge>
                </div>
                <div className="flex flex-col md:flex-row md:items-center md:gap-4 text-muted-foreground/70">
                  <span className="flex items-center gap-1.5 text-[9px] md:text-[10px] font-bold truncate max-w-[140px] md:max-w-none"><Mail className="h-3 w-3 shrink-0" /> {p.email}</span>
                  {p.phone && <span className="flex items-center gap-1.5 text-[9px] md:text-[10px] font-bold"><Phone className="h-3 w-3 shrink-0" /> {p.phone}</span>}
                </div>
              </div>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground/30 hover:text-primary transition-colors">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="p-1 border-none shadow-xl rounded-xl">
                <DropdownMenuItem onClick={() => { setEditingParticipant(p); setIsEditOpen(true); }} className="rounded-lg gap-2">
                  <Pencil className="size-3" /> Edit Details
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleDelete(p.id)} className="rounded-lg gap-2 text-destructive">
                  <Trash2 className="size-3" /> Remove
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        ))}
      </CardContent>

      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="border-none shadow-2xl sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-primary font-black uppercase tracking-widest text-sm">
              <Pencil className="h-4 w-4" /> Edit Participant
            </DialogTitle>
          </DialogHeader>
          {editingParticipant && (
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase">Full Name</Label>
                <Input value={editingParticipant.name} onChange={e => setEditingParticipant({...editingParticipant, name: e.target.value})} className="bg-muted/20 border-none" />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase">Email Address</Label>
                <Input value={editingParticipant.email} onChange={e => setEditingParticipant({...editingParticipant, email: e.target.value})} className="bg-muted/20 border-none" />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase">Transaction Role</Label>
                <Select value={editingParticipant.role} onValueChange={(v: any) => setEditingParticipant({...editingParticipant, role: v})}>
                  <SelectTrigger className="bg-muted/20 border-none">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {ROLES.map(role => <SelectItem key={role} value={role}>{role}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          <DialogFooter className="mt-4">
            <Button onClick={handleUpdate} disabled={loading} className="w-full bg-primary font-black text-xs uppercase tracking-widest">
              {loading ? <Loader2 className="animate-spin" /> : "Save Changes"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}