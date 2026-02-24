"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { 
  User, 
  Settings as SettingsIcon, 
  Bell, 
  Shield, 
  Link as LinkIcon, 
  Building, 
  Save,
  Mail,
  Smartphone,
  CheckCircle2,
  Globe,
  Camera
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

export default function SettingsPage() {
  const [loading, setLoading] = useState(false);

  const handleSave = (section: string) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Settings updated",
        description: `Your ${section} preferences have been saved successfully.`,
      });
    }, 800);
  };

  return (
    <div className="p-4 md:p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto pb-20">
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight">System Settings</h2>
        <p className="text-sm text-muted-foreground">Manage your personal profile and workspace configurations.</p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <ScrollArea className="w-full">
          <TabsList className="bg-card border shadow-sm p-1 rounded-lg h-12 inline-flex whitespace-nowrap">
            <TabsTrigger value="profile" className="px-6 data-[state=active]:bg-primary data-[state=active]:text-white text-xs md:text-sm font-bold uppercase tracking-widest">
              <User className="mr-2 h-4 w-4" /> Profile
            </TabsTrigger>
            <TabsTrigger value="workspace" className="px-6 data-[state=active]:bg-primary data-[state=active]:text-white text-xs md:text-sm font-bold uppercase tracking-widest">
              <Building className="mr-2 h-4 w-4" /> Workspace
            </TabsTrigger>
            <TabsTrigger value="notifications" className="px-6 data-[state=active]:bg-primary data-[state=active]:text-white text-xs md:text-sm font-bold uppercase tracking-widest">
              <Bell className="mr-2 h-4 w-4" /> Notifications
            </TabsTrigger>
            <TabsTrigger value="integrations" className="px-6 data-[state=active]:bg-primary data-[state=active]:text-white text-xs md:text-sm font-bold uppercase tracking-widest">
              <LinkIcon className="mr-2 h-4 w-4" /> Integrations
            </TabsTrigger>
          </TabsList>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>

        {/* PROFILE TAB */}
        <TabsContent value="profile" className="animate-in fade-in duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-1 border-none shadow-sm bg-card">
              <CardHeader>
                <CardTitle className="text-sm font-black uppercase tracking-widest text-muted-foreground">Avatar</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center justify-center space-y-4 py-8">
                <div className="relative group cursor-pointer">
                  <div className="h-32 w-32 rounded-full bg-primary/10 border-4 border-background shadow-xl flex items-center justify-center text-primary text-4xl font-black group-hover:opacity-80 transition-all overflow-hidden">
                    MA
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                      <Camera className="text-white h-8 w-8" />
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="font-bold">Mock Agent</h3>
                  <p className="text-xs text-muted-foreground">Transaction Coordinator</p>
                </div>
                <Button variant="outline" size="sm" className="w-full rounded-full text-[10px] font-black uppercase tracking-widest">
                  Change Photo
                </Button>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2 border-none shadow-sm bg-card">
              <CardHeader>
                <CardTitle className="text-sm font-black uppercase tracking-widest text-muted-foreground">Personal Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase">Full Name</Label>
                    <Input defaultValue="Mock Agent" className="bg-muted/20 border-none" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase">Email Address</Label>
                    <Input defaultValue="agent@dealflow.com" className="bg-muted/20 border-none" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase">Phone</Label>
                    <Input defaultValue="555-0199" className="bg-muted/20 border-none" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase">Language</Label>
                    <Input defaultValue="English (US)" className="bg-muted/20 border-none" />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="border-t pt-6 bg-muted/5">
                <Button onClick={() => handleSave("profile")} disabled={loading} className="ml-auto bg-primary rounded-full px-8 font-black text-[10px] uppercase tracking-[0.2em] shadow-lg shadow-primary/20">
                  {loading ? "Saving..." : "Update Profile"}
                </Button>
              </CardFooter>
            </Card>
          </div>
        </TabsContent>

        {/* WORKSPACE TAB */}
        <TabsContent value="workspace" className="animate-in fade-in duration-500">
          <Card className="border-none shadow-sm bg-card">
            <CardHeader>
              <CardTitle className="text-sm font-black uppercase tracking-widest text-muted-foreground">Organization Settings</CardTitle>
              <CardDescription>Configure branding and default behaviors for your workspace.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase">Workspace Name</Label>
                    <Input defaultValue="DealFlow HQ" className="bg-muted/20 border-none" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase">Default Timezone</Label>
                    <Input defaultValue="(GMT-05:00) Eastern Time" className="bg-muted/20 border-none" />
                  </div>
                </div>
                
                <Separator className="my-6" />
                
                <div className="space-y-4">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-primary">Automation Defaults</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-xl bg-muted/20">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-bold uppercase tracking-tight">Auto-Checklist Generation</span>
                        <span className="text-[10px] text-muted-foreground font-medium uppercase">Automatically generate tasks when a new file is opened.</span>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-xl bg-muted/20">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-bold uppercase tracking-tight">Smart Deadline Shifts</span>
                        <span className="text-[10px] text-muted-foreground font-medium uppercase">Recalculate task dates if a critical milestone shifts.</span>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t pt-6">
              <Button onClick={() => handleSave("workspace")} disabled={loading} className="ml-auto bg-primary rounded-full px-8 font-black text-[10px] uppercase tracking-[0.2em]">
                Save Changes
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        {/* NOTIFICATIONS TAB */}
        <TabsContent value="notifications" className="animate-in fade-in duration-500">
          <Card className="border-none shadow-sm bg-card">
            <CardHeader>
              <CardTitle className="text-sm font-black uppercase tracking-widest text-muted-foreground">Alert Preferences</CardTitle>
              <CardDescription>Decide how you want to be notified about transaction updates.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { title: "New Task Assigned", desc: "Get notified when a team member assigns a milestone to you.", icon: Mail },
                { title: "Upcoming Deadlines", desc: "Daily digest of tasks due in the next 48 hours.", icon: Globe },
                { title: "Document Uploaded", desc: "Receive alerts when a client or agent adds a new file.", icon: Smartphone },
                { title: "Activity Summary", desc: "Weekly summary of pipeline performance and volume.", icon: Shield },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-transparent hover:border-border transition-all">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-black uppercase tracking-tight">{item.title}</span>
                      <span className="text-[10px] text-muted-foreground font-medium uppercase leading-tight">{item.desc}</span>
                    </div>
                  </div>
                  <Switch defaultChecked={i < 3} />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* INTEGRATIONS TAB */}
        <TabsContent value="integrations" className="animate-in fade-in duration-500">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-none shadow-sm bg-card border-l-4 border-l-accent">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-black uppercase tracking-widest">GoHighLevel (GHL)</CardTitle>
                  <Badge className="bg-green-500/10 text-green-500 border-green-500/20 text-[8px] font-black uppercase">Connected</Badge>
                </div>
                <CardDescription>Sync contacts and opportunities directly from your CRM.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase">Location ID</Label>
                  <Input value="ghl_location_12345" readOnly className="bg-muted/40 border-none font-mono text-xs" />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase">API Key</Label>
                  <Input value="••••••••••••••••••••••••" readOnly className="bg-muted/40 border-none font-mono text-xs" />
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" size="sm" className="w-full rounded-full text-[10px] font-black uppercase tracking-widest text-destructive">
                  Disconnect GHL
                </Button>
              </CardFooter>
            </Card>

            <Card className="border-none shadow-sm bg-card border-l-4 border-l-primary/40">
              <CardHeader>
                <CardTitle className="text-sm font-black uppercase tracking-widest">Google Calendar</CardTitle>
                <CardDescription>Auto-sync transaction deadlines to your calendar.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center justify-center py-6">
                <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center mb-4">
                  <Globe className="h-8 w-8 text-muted-foreground/40" />
                </div>
                <Button className="bg-primary rounded-full px-8 text-[10px] font-black uppercase tracking-widest">
                  Connect Calendar
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
