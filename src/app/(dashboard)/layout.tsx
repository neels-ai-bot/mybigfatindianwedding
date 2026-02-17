"use client";

import {
  LayoutDashboard,
  Heart,
  MessageSquare,
  Wallet,
  Star,
  User,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import type { DashboardNavItem } from "@/components/layout/dashboard-shell";

const navItems: DashboardNavItem[] = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Saved Vendors", href: "/dashboard/saved", icon: Heart },
  { label: "My Quotes", href: "/dashboard/quotes", icon: MessageSquare },
  { label: "Budget", href: "/dashboard/budget", icon: Wallet },
  { label: "Reviews", href: "/dashboard/reviews", icon: Star },
  { label: "Profile", href: "/dashboard/profile", icon: User },
];

export default function CouplesDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell items={navItems}>{children}</DashboardShell>;
}
