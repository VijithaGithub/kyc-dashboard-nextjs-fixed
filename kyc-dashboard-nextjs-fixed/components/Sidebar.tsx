"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, FileText, CreditCard, ReceiptText, FileCheck, Megaphone, Menu } from "lucide-react";
import { useState } from "react";

const nav = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/applications", label: "Applications", icon: FileText },
  { href: "/billing", label: "Billing", icon: CreditCard },
  { href: "/rate-card", label: "Rate Card", icon: ReceiptText },
  { href: "/agreements", label: "Agreement Copy", icon: FileCheck },
  { href: "/notices", label: "Notices", icon: Megaphone }
];

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(true);

  return (
    <aside className={`border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 ${open ? "w-64" : "w-16"} transition-all duration-200 overflow-hidden`}>
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-xl bg-indigo-600" />
          {open && <span className="font-semibold">KYC Portal</span>}
        </div>
        <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800" onClick={() => setOpen(!open)} aria-label="Toggle sidebar">
          <Menu className="h-5 w-5" />
        </button>
      </div>
      <nav className="px-2">
        {nav.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link key={href} href={href} className={`flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 ${active ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300" : ""}`}>
              <Icon className="h-5 w-5" />
              {open && <span>{label}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
