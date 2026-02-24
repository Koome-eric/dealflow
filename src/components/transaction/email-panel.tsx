
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Sparkles, Send, Loader2, ChevronRight, User, Pencil } from "lucide-react";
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

const TEMPLATES = [
  { id: '1', name: 'Welcome Email', role: 'Buyer', desc: 'Introduction to process', recipient: 'John Doe', email: 'john@gmail.com' },
  { id: '2', name: 'Due Diligence Reminder', role: 'Buyer Agent', desc: 'Deadline approaching', recipient: 'Jane Smith', email: 'jane@remax.com' },
  { id: '3', name: 'Earnest Money Confirmation', role: 'Seller', desc: 'Confirming receipt', recipient: 'Mike Brown', email: 'mike@house.com' },
  { id: '4', name: 'Closing Logistics', role: 'Buyer', desc: 'Prep for possession', recipient: 'John Doe', email: 'john@gmail.com' },
];

export function EmailPanel({ transactionId }: { transactionId: string }) {
  const [selectedTemplate, setSelectedTemplate] = useState<typeof TEMPLATES[0] | null>(null);
  const [draft, setDraft] = useState({ subject: "", body: "" });
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const handleCompose = (template: typeof TEMPLATES[0]) => {
    setSelectedTemplate(template);
    setOpen(true);
    setLoading(true);
    
    setTimeout(() => {
      setDraft({ 
        subject: `Property Update: 123 Elm Street | ${template.name}`, 
        body: `Hi ${template.recipient},\n\nI hope this email finds you well. I'm reaching out regarding the transaction for 123 Elm Street.\n\nWe are currently in the ${template.role} phase of our workflow. Please review the attached details and let me know if you have any questions.\n\nBest regards,\nMock Transaction Agent`
      });
      setLoading(false);
    }, 1000);
  };

  const handleSend = () => {
    setLoading(true);
    setTimeout(() => {
      toast({ 
        title: "Email Sent Successfully", 
        description: `Draft logged to Activity Timeline and delivered to ${selectedTemplate?.email}` 
      });
      setLoading(false);
      setOpen(false);
    }, 1000);
  };

  return (
    <Card className="border-none shadow-sm bg-card transition-colors duration-300">
      <CardHeader className="flex flex-row items-center justify-between border-b pb-4 bg-muted/10">
        <CardTitle className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5 text-primary" /> Smart Outreach
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-2 px-2 md:px-4">
        {TEMPLATES.map((t) => (
          <div 
            key={t.id} 
            onClick={() => handleCompose(t)}
            className="flex items-center justify-between p-3 rounded-xl border-2 border-transparent bg-muted/20 hover:border-primary/40 hover:bg-background cursor-pointer group transition-all"
          >
            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] font-black text-foreground/80 group-hover:text-primary tracking-tight uppercase">{t.name}</span>
              <span className="text-[9px] text-muted-foreground font-bold uppercase">Recipient: {t.recipient}</span>
            </div>
            <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
              <Pencil className="h-3 w-3 text-primary" />
            </div>
          </div>
        ))}

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="max-w-2xl border-none shadow-2xl overflow-hidden">
            <DialogHeader className="border-b pb-4">
              <DialogTitle className="flex items-center gap-2 text-primary font-black uppercase tracking-widest text-sm">
                <Sparkles className="h-4 w-4" /> AI Assisted Email Draft
              </DialogTitle>
            </DialogHeader>
            
            <div className="space-y-6 pt-4">
              <div className="p-4 bg-muted/40 rounded-xl flex items-center justify-between border border-dashed border-primary/20">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-white font-black text-xs">
                    {selectedTemplate?.recipient?.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-black uppercase tracking-tight">{selectedTemplate?.recipient}</span>
                    <span className="text-[10px] text-muted-foreground font-medium">{selectedTemplate?.email}</span>
                  </div>
                </div>
                <Badge variant="outline" className="text-[9px] font-black uppercase bg-background border-primary/20">{selectedTemplate?.role}</Badge>
              </div>

              {loading ? (
                <div className="flex flex-col items-center justify-center py-20 gap-4">
                  <Loader2 className="h-10 w-10 animate-spin text-primary" />
                  <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Generating Smart Context...</p>
                </div>
              ) : (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase text-muted-foreground font-black tracking-widest">Subject Line</Label>
                    <Input 
                      value={draft.subject} 
                      onChange={e => setDraft(prev => ({...prev, subject: e.target.value}))}
                      className="bg-muted/10 font-bold border-none h-11 focus-visible:ring-1"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase text-muted-foreground font-black tracking-widest">Email Content</Label>
                    <Textarea 
                      className="min-h-[250px] bg-muted/10 border-none font-medium text-sm leading-relaxed p-4 focus-visible:ring-1" 
                      value={draft.body} 
                      onChange={e => setDraft(prev => ({...prev, body: e.target.value}))}
                    />
                  </div>
                </div>
              )}
            </div>

            <DialogFooter className="gap-2 border-t pt-4 mt-2">
              <Button variant="ghost" className="font-bold text-[10px] uppercase" onClick={() => setOpen(false)}>Discard</Button>
              <Button 
                onClick={handleSend} 
                disabled={loading} 
                className="bg-primary hover:bg-primary/90 px-8 rounded-full font-black text-[10px] uppercase tracking-widest shadow-lg shadow-primary/20"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Send className="mr-2 h-4 w-4" />} Send Draft
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}
