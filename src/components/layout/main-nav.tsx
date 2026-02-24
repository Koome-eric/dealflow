"use client";

import Link from "disable-next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  Files, 
  PlusCircle, 
  Settings, 
  LogOut,
  LogIn,
  Building2
} from "lucide-react";
import { 
  Sidebar, 
  SidebarContent, 
  SidebarFooter, 
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem 
} from "@/components/ui/sidebar";
import { useAuth, useUser } from "@/firebase";
import { GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { toast } from "@/hooks/use-toast";
import LinkNext from "next/link";

const items = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Transactions",
    url: "/transactions",
    icon: Files,
  },
  {
    title: "New Transaction",
    url: "/transactions/new",
    icon: PlusCircle,
  },
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
  },
];

export function MainNav() {
  const pathname = usePathname();
  const auth = useAuth();
  const { user } = useUser();

  const handleLogin = async () => {
    if (!auth) return;
    try {
      const provider = new GoogleAuthProvider();
      // Added custom parameter to force account selection if needed
      provider.setCustomParameters({ prompt: 'select_account' });
      const result = await signInWithPopup(auth, provider);
      if (result.user) {
        toast({ title: "Welcome!", description: `Signed in as ${result.user.displayName}` });
      }
    } catch (error: any) {
      console.error("Auth Error:", error);
      let message = "Could not authenticate with Google.";
      if (error.code === 'auth/popup-blocked') {
        message = "Popup was blocked by your browser. Please allow popups for this site.";
      } else if (error.code === 'auth/operation-not-allowed') {
        message = "Google Sign-in is not enabled in the Firebase Console.";
      }
      toast({ title: "Login failed", description: message, variant: "destructive" });
    }
  };

  const handleLogout = async () => {
    if (!auth) return;
    try {
      await signOut(auth);
      toast({ title: "Signed out", description: "See you next time!" });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border bg-sidebar text-sidebar-foreground">
      <SidebarHeader className="p-4 border-b border-sidebar-border/50">
        <div className="flex items-center gap-2 px-2 py-2">
          <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Building2 className="size-5" />
          </div>
          <div className="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
            <span className="truncate font-semibold">DealFlow</span>
            <span className="truncate text-xs text-sidebar-foreground/70">Workspace</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.url}
                tooltip={item.title}
                className={cn(
                  "flex items-center gap-3 px-4 py-6 rounded-md transition-colors",
                  pathname === item.url 
                    ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium" 
                    : "hover:bg-sidebar-accent/50 text-sidebar-foreground/80"
                )}
              >
                <LinkNext href={item.url}>
                  <item.icon className="size-5" />
                  <span className="group-data-[collapsible=icon]:hidden">{item.title}</span>
                </LinkNext>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4 border-t border-sidebar-border/50">
        <SidebarMenu>
          <SidebarMenuItem>
            {user ? (
              <SidebarMenuButton
                onClick={handleLogout}
                tooltip="Logout"
                className="flex items-center gap-3 px-4 py-6 text-sidebar-foreground/80 hover:bg-sidebar-accent/50 hover:text-destructive"
              >
                <LogOut className="size-5" />
                <span className="group-data-[collapsible=icon]:hidden">Logout</span>
              </SidebarMenuButton>
            ) : (
              <SidebarMenuButton
                onClick={handleLogin}
                tooltip="Login"
                className="flex items-center gap-3 px-4 py-6 text-sidebar-foreground/80 hover:bg-sidebar-accent/50"
              >
                <LogIn className="size-5" />
                <span className="group-data-[collapsible=icon]:hidden">Login with Google</span>
              </SidebarMenuButton>
            )}
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
