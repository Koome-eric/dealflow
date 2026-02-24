
"use client";

import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText, Upload, Loader2, Trash2 } from "lucide-react";
import { useCollection, useFirestore } from "@/firebase";
import { collection, query, where, deleteDoc, doc } from "firebase/firestore";
import { Document as TransactionDocument } from "@/types";
import { toast } from "@/hooks/use-toast";

export function DocumentsPanel({ transactionId }: { transactionId: string }) {
  const db = useFirestore();
  
  const docsQuery = useMemo(() => {
    if (!db) return null;
    return query(collection(db, "documents"), where("transactionId", "==", transactionId));
  }, [db, transactionId]);

  const { data: documents, loading } = useCollection<TransactionDocument>(docsQuery);

  const handleDelete = async (id: string) => {
    if (!db) return;
    try {
      await deleteDoc(doc(db, "documents", id));
      toast({ title: "Document removed" });
    } catch (e) {
      toast({ title: "Error", description: "Could not delete document.", variant: "destructive" });
    }
  };

  if (loading) return <div className="p-8 text-center"><Loader2 className="animate-spin inline-block mr-2" /> Loading repository...</div>;

  return (
    <Card className="border-none shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
        <CardTitle className="text-sm font-semibold">Document Repository</CardTitle>
        <Button size="sm" className="bg-accent hover:bg-accent/90" onClick={() => toast({ title: "Storage integration pending" })}>
          <Upload className="mr-2 h-4 w-4" /> Upload
        </Button>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {documents?.map((doc) => (
            <div key={doc.id} className="relative flex flex-col items-center justify-center p-6 border rounded-xl hover:bg-muted/50 cursor-pointer transition-all border-dashed border-2 group">
              <FileText className="h-8 w-8 text-primary mb-3" />
              <span className="text-xs font-semibold text-center truncate w-full">{doc.fileName}</span>
              <span className="text-[10px] text-muted-foreground mt-1 capitalize">{doc.category}</span>
              <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button size="icon" variant="ghost" className="h-6 w-6" asChild>
                  <a href={doc.fileUrl} target="_blank" rel="noopener noreferrer"><Download className="h-3 w-3" /></a>
                </Button>
                <Button size="icon" variant="ghost" className="h-6 w-6 text-destructive" onClick={() => handleDelete(doc.id)}>
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </div>
          ))}
          {(!documents || documents.length === 0) && (
            <div className="col-span-full py-12 flex flex-col items-center justify-center border-2 border-dashed rounded-xl text-muted-foreground">
              <Upload className="h-8 w-8 mb-4 opacity-20" />
              <p className="text-sm">No documents uploaded yet.</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
