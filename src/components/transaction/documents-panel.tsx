
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText, Upload, Trash2 } from "lucide-react";

const DUMMY_DOCS = [
  { id: "doc_1", fileName: "Purchase_Agreement_Signed.pdf", category: "contract", fileUrl: "#" },
  { id: "doc_2", fileName: "Lead_Based_Paint_Disclosure.pdf", category: "disclosure", fileUrl: "#" },
  { id: "doc_3", fileName: "EMD_Receipt.png", category: "receipt", fileUrl: "#" },
];

export function DocumentsPanel({ transactionId }: { transactionId: string }) {
  return (
    <Card className="border-none shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
        <CardTitle className="text-sm font-semibold">Document Repository</CardTitle>
        <Button size="sm" className="bg-accent hover:bg-accent/90">
          <Upload className="mr-2 h-4 w-4" /> Upload
        </Button>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {DUMMY_DOCS.map((doc) => (
            <div key={doc.id} className="relative flex flex-col items-center justify-center p-6 border rounded-xl hover:bg-muted/50 cursor-pointer transition-all border-dashed border-2 group">
              <FileText className="h-8 w-8 text-primary mb-3" />
              <span className="text-xs font-semibold text-center truncate w-full">{doc.fileName}</span>
              <span className="text-[10px] text-muted-foreground mt-1 capitalize">{doc.category}</span>
              <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button size="icon" variant="ghost" className="h-6 w-6">
                  <Download className="h-3 w-3" />
                </Button>
                <Button size="icon" variant="ghost" className="h-6 w-6 text-destructive">
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
