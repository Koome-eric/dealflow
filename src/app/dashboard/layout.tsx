
import { MainNav } from "@/components/layout/main-nav";
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen w-full overflow-hidden">
      <MainNav />
      <SidebarInset className="flex flex-col flex-1 overflow-hidden">
        <header className="flex h-16 shrink-0 items-center justify-between border-b px-6 bg-card">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <div className="h-4 w-px bg-border mx-2" />
            <h1 className="text-sm font-semibold text-foreground/70">Workspace</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end mr-2">
              <span className="text-xs font-semibold">Mock Agent</span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Transaction Coordinator</span>
            </div>
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs border border-primary/20">
              MA
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-8">
          {children}
        </main>
      </SidebarInset>
    </div>
  );
}
