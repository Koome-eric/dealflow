import type { Metadata } from 'next';
import './globals.css';
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseClientProvider } from '@/firebase';
import { FirebaseErrorListener } from '@/components/FirebaseErrorListener';
import { ThemeProvider } from '@/components/theme-provider';
import { MainNav } from '@/components/layout/main-nav';
import { ThemeToggle } from '@/components/layout/theme-toggle';

export const metadata: Metadata = {
  title: 'DealFlow Workspace | Transaction Management',
  description: 'Professional real estate transaction management system integrated with GoHighLevel.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background">
        <ThemeProvider defaultTheme="light">
          <FirebaseClientProvider>
            <FirebaseErrorListener />
            <SidebarProvider>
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
                        <span className="text-[8px] md:text-[10px] text-muted-foreground uppercase tracking-wider hidden xs:block">Coordinator</span>
                      </div>
                      <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs border border-primary/20">
                        MA
                      </div>
                    </div>
                  </header>
                  <main className="flex-1 overflow-y-auto">
                    {children}
                  </main>
                </SidebarInset>
              </div>
            </SidebarProvider>
          </FirebaseClientProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
