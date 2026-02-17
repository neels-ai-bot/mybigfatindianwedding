"use client";

import {
  LayoutDashboard,
  User,
  Images,
  IndianRupee,
  MessageSquare,
  Star,
  BarChart3,
  CreditCard,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import type { DashboardNavItem } from "@/components/layout/dashboard-shell";

const navItems: DashboardNavItem[] = [
  { label: "Overview", href: "/vendor-dashboard", icon: LayoutDashboard },
  { label: "Profile", href: "/vendor-dashboard/profile", icon: User },
  { label: "Portfolio", href: "/vendor-dashboard/portfolio", icon: Images },
  { label: "Pricing", href: "/vendor-dashboard/pricing", icon: IndianRupee },
  { label: "Leads", href: "/vendor-dashboard/quotes", icon: MessageSquare },
  { label: "Reviews", href: "/vendor-dashboard/reviews", icon: Star },
  { label: "Analytics", href: "/vendor-dashboard/analytics", icon: BarChart3 },
  {
    label: "Subscription",
    href: "/vendor-dashboard/subscription",
    icon: CreditCard,
  },
];

export default function VendorDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell items={navItems}>{children}</DashboardShell>;
}
