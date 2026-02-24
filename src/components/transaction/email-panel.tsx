
"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Sparkles, Send, Loader2, ChevronRight, User } from "lucide-react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter 
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { composeTransactionEmail } from "@/ai/flows/compose-transaction-email-flow";
import { useCollection, useFirestore, useUser } from "@/firebase";
import { collection, query, where, addDoc } from "firebase/firestore";
import { Participant } from "@/types";
import { sendEmailViaGHL } from "@/lib/ghl";

const TEMPLATES = [
  { id: '1', name: 'Welcome Email', role: 'Buyer', desc: 'Introduction to process' },
  { id: '2', name: 'Due Diligence Reminder', role: 'Buyer Agent', desc: 'Deadline approaching' },
  { id: '3', name: 'Earnest Money Confirmation', role: 'Seller', desc: 'Confirming deposit receipt' },
  { id: '4', name: 'Closing Logistics', role: 'Buyer', desc: 'Prep for possession' },
  { id: '5', name: 'Attorney Introduction', role: 'Attorney', desc: 'Link to contract' },
];

export function EmailPanel({ transactionId }: { transactionId: string }) {
  const db = useFirestore();
  const { user } = useUser();
  
  const participantsQuery = useMemo(() => {
    if (!db) return null;
    return query(collection(db, "participants"), where("transactionId", "==", transactionId));
  }, [db, transactionId]);

  const { data: participants } = useCollection<Participant>(participantsQuery);

  const [selectedTemplate, setSelectedTemplate] = useState<typeof TEMPLATES[0] | null>(null);
  const [draft, setDraft] = useState({ subject: "", body: "" });
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  // Programmed Recipients Logic
  const programmedRecipient = useMemo(() => {
    if (!selectedTemplate || !participants) return null;
    return participants.find(p => p.role === selectedTemplate.role);
  }, [selectedTemplate, participants]);

  const handleCompose = async (template: typeof TEMPLATES[0]) => {
    setSelectedTemplate(template);
    setOpen(true);
    setLoading(true);
    try {
      const res = await composeTransactionEmail({ 
        transactionId, 
        recipientRole: template.role 
      });
      setDraft({ subject: res.emailSubject, body: res.emailBody });
    } catch (e) {
      toast({ title: "Drafting failed", description: "AI could not generate draft based on context.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async () => {
    if (!selectedTemplate || !db || !user || !programmedRecipient) return;
    
    setLoading(true);
    try {
      await sendEmailViaGHL(programmedRecipient.ghlContactId, draft.subject, draft.body);
      
      await addDoc(collection(db, "activities"), {
        transactionId,
        type: "email",
        description: `Sent '${selectedTemplate.name}' to ${programmedRecipient.name} (${programmedRecipient.role})`,
        createdBy: user.uid,
        createdAt: new Date().toISOString(),
      });

      toast({ title: "Email Sent", description: `Successfully delivered to ${programmedRecipient.email}` });
      setOpen(false);
    } catch (e) {
      toast({ title: "Send failed", description: "GoHighLevel API communication error.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-none shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
        <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
          <Mail className="h-3.5 w-3.5 text-primary" /> Smart Emails
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-2">
        {TEMPLATES.map((t) => (
          <div 
            key={t.id} 
            onClick={() => handleCompose(t)}
            className="flex items-center justify-between p-3 rounded-xl border border-border/40 hover:border-primary/50 hover:bg-primary/5 cursor-pointer group transition-all"
          >
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-bold text-foreground/80 group-hover:text-primary">{t.name}</span>
              <span className="text-[10px] text-muted-foreground font-medium uppercase">Role: {t.role}</span>
            </div>
            <ChevronRight className="h-4 w-4 text-muted-foreground/30 group-hover:text-primary transition-transform group-hover:translate-x-1" />
          </div>
        ))}

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" /> AI Generated: {selectedTemplate?.name}
              </DialogTitle>
            </DialogHeader>
            
            <div className="space-y-6 pt-4">
              {/* Recipient Indicator */}
              <div className="p-3 bg-muted/40 rounded-lg flex items-center justify-between border">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <User className="h-4 w-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold">{programmedRecipient?.name || "No recipient found"}</span>
                    <span className="text-[10px] text-muted-foreground">{programmedRecipient?.email || "Add contact for this role"}</span>
                  </div>
                </div>
                <Badge variant="outline" className="text-[10px]">{selectedTemplate?.role}</Badge>
              </div>

              {loading && !draft.body ? (
                <div className="flex flex-col items-center justify-center py-16 gap-4">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  <p className="text-xs text-muted-foreground">Analyzing contract dates and participant details...</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-xs uppercase text-muted-foreground font-bold tracking-wider">Subject Line</Label>
                    <Input 
                      value={draft.subject} 
                      onChange={e => setDraft(prev => ({...prev, subject: e.target.value}))}
                      className="bg-muted/20 font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs uppercase text-muted-foreground font-bold tracking-wider">Message Content</Label>
                    <Textarea 
                      className="min-h-[350px] bg-muted/20 font-body text-sm leading-relaxed" 
                      value={draft.body} 
                      onChange={e => setDraft(prev => ({...prev, body: e.target.value}))}
                    />
                  </div>
                </div>
              )}
            </div>

            <DialogFooter className="gap-2 sm:justify-between border-t pt-4">
              <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>Cancel Draft</Button>
              <Button 
                onClick={handleSend} 
                disabled={loading || !programmedRecipient} 
                className="bg-primary hover:bg-primary/90 px-8"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Send className="mr-2 h-4 w-4" />} Send via GoHighLevel
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}
