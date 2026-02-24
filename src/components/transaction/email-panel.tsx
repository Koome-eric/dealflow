
"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Sparkles, Send, Loader2, ChevronRight } from "lucide-react";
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
import { toast } from "@/hooks/use-toast";
import { composeTransactionEmail } from "@/ai/flows/compose-transaction-email-flow";
import { useCollection, useFirestore, useAuth } from "@/firebase";
import { collection, query, where, addDoc } from "firebase/firestore";
import { Participant } from "@/types";
import { sendEmailViaGHL } from "@/lib/ghl";

const TEMPLATES = [
  { id: '1', name: 'Welcome Email', role: 'Buyer', desc: 'Introduction to process' },
  { id: '2', name: 'Due Diligence Reminder', role: 'Buyer Agent', desc: 'Deadline approaching' },
  { id: '3', name: 'Earnest Money Received', role: 'Seller', desc: 'Confirmation of deposit' },
  { id: '4', name: 'Closing Logistics', role: 'Buyer', desc: 'Utility setup and prep' },
];

export function EmailPanel({ transactionId }: { transactionId: string }) {
  const db = useFirestore();
  const { user } = useAuth();
  
  const participantsQuery = useMemo(() => {
    if (!db) return null;
    return query(collection(db, "participants"), where("transactionId", "==", transactionId));
  }, [db, transactionId]);

  const { data: participants } = useCollection<Participant>(participantsQuery);

  const [selectedTemplate, setSelectedTemplate] = useState<typeof TEMPLATES[0] | null>(null);
  const [draft, setDraft] = useState({ subject: "", body: "" });
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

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
      toast({ title: "Drafting failed", description: "AI could not generate draft.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async () => {
    if (!selectedTemplate || !db || !user) return;
    
    // Find recipient
    const recipient = participants?.find(p => p.role === selectedTemplate.role);
    if (!recipient) {
      toast({ title: "No recipient", description: `No ${selectedTemplate.role} participant found for this transaction.`, variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      await sendEmailViaGHL(recipient.ghlContactId, draft.subject, draft.body);
      
      await addDoc(collection(db, "activities"), {
        transactionId,
        type: "email",
        description: `Sent '${selectedTemplate.name}' to ${recipient.name} (${recipient.role})`,
        createdBy: user.uid,
        createdAt: new Date().toISOString(),
      });

      toast({ title: "Email Sent", description: "Successfully delivered via GoHighLevel API." });
      setOpen(false);
    } catch (e) {
      toast({ title: "Send failed", description: "GHL API error.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-none shadow-sm h-full">
      <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
        <CardTitle className="text-sm font-semibold flex items-center gap-2">
          <Mail className="h-4 w-4 text-primary" /> Smart Emails
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6 space-y-3">
        {TEMPLATES.map((t) => (
          <div 
            key={t.id} 
            onClick={() => handleCompose(t)}
            className="flex items-center justify-between p-3 rounded-lg border border-border/40 hover:border-primary/50 hover:bg-primary/5 cursor-pointer group transition-all"
          >
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-semibold text-foreground/80 group-hover:text-primary">{t.name}</span>
              <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-tight">Recipients: {t.role}</span>
            </div>
            <ChevronRight className="h-4 w-4 text-muted-foreground/30 group-hover:text-primary" />
          </div>
        ))}

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" /> AI Draft: {selectedTemplate?.name}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              {loading && !draft.body ? (
                <div className="flex flex-col items-center justify-center py-20 gap-4">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  <p className="text-sm text-muted-foreground">AI is composing your email based on transaction context...</p>
                </div>
              ) : (
                <>
                  <div className="space-y-2">
                    <Label className="text-xs uppercase text-muted-foreground font-bold">Subject</Label>
                    <Input 
                      value={draft.subject} 
                      onChange={e => setDraft(prev => ({...prev, subject: e.target.value}))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs uppercase text-muted-foreground font-bold">Message</Label>
                    <Textarea 
                      className="min-h-[300px]" 
                      value={draft.body} 
                      onChange={e => setDraft(prev => ({...prev, body: e.target.value}))}
                    />
                  </div>
                </>
              )}
            </div>
            <DialogFooter className="gap-2">
              <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
              <Button 
                onClick={handleSend} 
                disabled={loading} 
                className="bg-primary hover:bg-primary/90"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Send className="mr-2 h-4 w-4" />} Send via GHL
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}
