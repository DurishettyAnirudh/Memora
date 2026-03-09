"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  Home,
  MessageCircle,
  Calendar,
  FolderKanban,
  Brain,
  Settings,
  Search,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { useUIStore } from "@/stores/useUIStore";

const navItems = [
  { href: "/today", label: "Today", icon: Home },
  { href: "/chat", label: "Chat", icon: MessageCircle },
  { href: "/calendar", label: "Calendar", icon: Calendar },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/memory", label: "Memory", icon: Brain },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const sidebarOpen = useUIStore((s) => s.sidebarOpen);

  return (
    <aside
      className={cn(
        "fixed left-0 top-12 bottom-0 z-40 flex flex-col border-r border-border-subtle bg-bg-base transition-all duration-200",
        sidebarOpen ? "w-[220px]" : "w-12",
      )}
    >
      <nav className="flex flex-1 flex-col gap-1 p-2 pt-4">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "relative flex items-center gap-3 rounded-[6px] px-3 py-2 text-sm font-sans transition-colors",
                isActive
                  ? "text-text-primary"
                  : "text-text-secondary hover:text-text-primary hover:bg-bg-hover",
                !sidebarOpen && "justify-center px-0",
              )}
            >
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-0.5 rounded-r bg-accent" />
              )}
              <Icon size={18} />
              {sidebarOpen && <span>{label}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

export function Topbar() {
  const sidebarOpen = useUIStore((s) => s.sidebarOpen);
  const toggleSidebar = useUIStore((s) => s.toggleSidebar);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex h-12 items-center border-b border-border-subtle bg-bg-base px-4">
      <button
        onClick={toggleSidebar}
        className="mr-3 text-text-secondary hover:text-text-primary transition-colors"
        aria-label="Toggle sidebar"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path d="M2 4.5h14M2 9h14M2 13.5h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      <span className="font-mono text-sm font-medium tracking-wide text-text-primary">
        memora
      </span>
      <div className="ml-auto flex items-center gap-3">
        <button className="text-text-tertiary hover:text-text-primary transition-colors">
          <Search size={16} />
        </button>
        <div className="h-2 w-2 rounded-full bg-status-success" title="AI connected" />
      </div>
    </header>
  );
}

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const sidebarOpen = useUIStore((s) => s.sidebarOpen);

  return (
    <div className="h-screen overflow-hidden bg-bg-base">
      <Topbar />
      <Sidebar />
      <main
        className={cn(
          "pt-12 h-full transition-all duration-200",
          sidebarOpen ? "pl-[220px]" : "pl-12",
        )}
      >
        <div className="h-full overflow-y-auto p-6">{children}</div>
      </main>
    </div>
  );
}
