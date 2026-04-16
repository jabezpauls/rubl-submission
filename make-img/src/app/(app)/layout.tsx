import { requireAuth } from "@/lib/auth-helpers";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { AppHeader } from "@/components/layout/app-header";
import { SidebarProvider } from "@/components/layout/sidebar-context";
import { AgentPanel } from "@/components/layout/agent-panel";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAuth();

  return (
    <SidebarProvider>
      <div className="flex h-screen bg-background overflow-x-hidden">
        <AppSidebar />
        <main className="flex-1 flex flex-col overflow-hidden">
          <AppHeader />
          <div className="flex-1 overflow-auto">{children}</div>
        </main>
        <AgentPanel />
      </div>
    </SidebarProvider>
  );
}
