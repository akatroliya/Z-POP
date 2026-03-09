"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Home,
  Users,
  Briefcase,
  Settings,
  Shield,
  Book,
  FileText,
  MessageSquare,
  BarChart,
  ClipboardList,
  LayoutDashboard,
  Bot,
  Presentation,
  Milestone,
  TrendingDown,
  ListChecks,
  LayoutGrid,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const appLinks = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin", label: "Admin Console", icon: LayoutGrid },
  { href: "/chat-with-data", label: "Chat with Data", icon: Briefcase },
  { href: "/npi-tracker", label: "NPI Tracker", icon: FileText },
  {
    href: "/feature-request-dedup",
    label: "Feature Request Dedup",
    icon: MessageSquare,
  },
  { href: "/innovation-feed", label: "Innovation Feed", icon: BarChart },
  { href: "/quote-to-cash", label: "Quote to Cash", icon: ClipboardList },
  {
    href: "/knowledge-builder",
    label: "Knowledge Builder",
    icon: Book,
  },
  {
    href: "/chat-with-knowledge",
    label: "Chat with Knowledge",
    icon: Bot,
  },
  { href: "/qbr-deck", label: "QBR Deck", icon: Presentation },
  { href: "/roadmap", label: "Roadmap", icon: Milestone },
  { href: "/churn-scoring", label: "Churn Scoring", icon: TrendingDown },
  {
    href: "/feature-priority",
    label: "Feature Priority",
    icon: ListChecks,
  },
];

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <div
      className={cn(
        "relative h-screen bg-secondary text-secondary-foreground transition-all duration-300 ease-in-out",
        isCollapsed ? "w-20" : "w-64"
      )}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between p-4">
          {!isCollapsed && <h1 className="text-xl font-bold">Admin</h1>}
          <Button variant="ghost" size="icon" onClick={toggleSidebar}>
            {isCollapsed ? <ChevronRight /> : <ChevronLeft />}
          </Button>
        </div>
        <nav className="flex-1 space-y-2 p-4">
          {appLinks.map((link) => {
            const isActive = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center space-x-3 rounded-md p-2 text-sm font-medium",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-muted",
                  isCollapsed && "justify-center"
                )}
              >
                <link.icon className="h-5 w-5" />
                {!isCollapsed && <span>{link.label}</span>}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
