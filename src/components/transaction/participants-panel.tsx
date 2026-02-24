
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UserPlus, Mail, Phone, MoreVertical } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const DUMMY_PARTICIPANTS = [
  { id: "p1", name: "John Doe", email: "john@example.com", phone: "555-0101", role: "Buyer" },
  { id: "p2", name: "Jane Smith", email: "jane@example.com", phone: "555-0102", role: "Listing Agent" },
  { id: "p3", name: "Robert Johnson", email: "robert@atty.com", phone: "555-0103", role: "Attorney" },
];

export function ParticipantsPanel({ transactionId }: { transactionId: string }) {
  return (
    <Card className="border-none shadow-sm h-full">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 border-b">
        <CardTitle className="text-sm font-semibold">Participants</CardTitle>
        <Button size="sm" variant="ghost" className="h-8 text-xs text-primary">
          <UserPlus className="mr-1 h-3 w-3" /> Add
        </Button>
      </CardHeader>
      <CardContent className="pt-6 space-y-4">
        {DUMMY_PARTICIPANTS.map((p) => (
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
      </CardContent>
    </Card>
  );
}
