import { MainNav } from "@/components/layout/main-nav";
import { ThemeToggle } from "@/components/layout/theme-toggle";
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
        <header className="flex h-16 shrink-0 items-center justify-between border-b px-4 md:px-6 bg-card transition-colors duration-300">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <div className="h-4 w-px bg-border mx-2" />
            <h1 className="text-sm font-semibold text-foreground/70 hidden sm:block">Workspace</h1>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <ThemeToggle />
            <div className="flex flex-col items-end mr-1 md:mr-2">
              <span className="text-[10px] md:text-xs font-semibold">Mock Agent</span>
              <span className="text-[8px] md:text-[10px] text-muted-foreground uppercase tracking-wider">Coordinator</span>
            </div>
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs border border-primary/20">
              MA
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          {children}
        </main>
      </SidebarInset>
    </div>
  );
}