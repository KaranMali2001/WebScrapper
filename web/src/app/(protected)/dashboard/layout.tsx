"use client";

import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { Button } from "@/components/ui/button";
import { useLogout } from "@/hooks/useAuth";
import { useAuthStore } from "@/store/authStore";
import { LogOut, Plus } from "lucide-react";
import Link from "next/link";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = useAuthStore((state) => state.user);
  const logout = useLogout();

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <header className="border-b bg-card">
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex-1 min-w-0">
                <h1 className="text-xl sm:text-2xl font-bold truncate">Web Scraper</h1>
                <p className="text-sm text-muted-foreground truncate">Welcome back, {user?.username}!</p>
              </div>
              <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
                <Link href="/dashboard/new" className="flex-1 sm:flex-initial">
                  <Button className="w-full sm:w-auto">
                    <Plus className="mr-2 h-4 w-4" />
                    <span className="hidden xs:inline">New Task</span>
                    <span className="xs:hidden">New</span>
                  </Button>
                </Link>
                <Button variant="outline" onClick={logout} className="flex-shrink-0">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span className="hidden sm:inline">Logout</span>
                </Button>
              </div>
            </div>
          </div>
        </header>
        <main className="container mx-auto px-4 py-6 sm:py-8">{children}</main>
      </div>
    </ProtectedRoute>
  );
}
