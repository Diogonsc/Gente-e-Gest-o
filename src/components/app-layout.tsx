import { Outlet } from "react-router-dom"
import { AppSidebar } from "@/components/app-sidebar"
import { ModeToggle } from "@/components/mode-toggle"
import { AppBreadcrumb } from "@/components/app-breadcrumb"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"

export function AppLayout() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 items-center justify-between border-b px-4">
          <div className="flex min-w-0 items-center gap-3">
            <SidebarTrigger />
            <AppBreadcrumb />
          </div>
          <ModeToggle />
        </header>
        <main className="flex-1 p-6"><Outlet /></main>
      </SidebarInset>
    </SidebarProvider>
  )
}
