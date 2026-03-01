"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/dashboard/leads", label: "Leads" },
  { href: "/dashboard/applications", label: "Applications" },
  { href: "/dashboard/resumes", label: "Resumes" },
  { href: "/dashboard/cover-letters", label: "Cover Letters" },
  { href: "/dashboard/analytics", label: "Analytics" },
  { href: "/dashboard/billing", label: "Billing" },
  { href: "/dashboard/settings", label: "Settings" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <div className="brand">
        <h1>Lady.AI</h1>
        <p>Career OS • multi-tenant ready</p>
      </div>

      <ul className="nav-list">
        {nav.map((item) => {
          const active = pathname === item.href;
          return (
            <li key={item.href}>
              <Link href={item.href} className={`nav-item ${active ? "active" : ""}`}>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
