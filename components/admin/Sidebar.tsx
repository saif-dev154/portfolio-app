"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, FolderOpen, Code2, Briefcase, Trophy, MessageSquare, User, ExternalLink } from "lucide-react";

const nav = [
  { href: "/admin/dashboard",    icon: LayoutDashboard, label: "Dashboard" },
  { href: "/admin/projects",     icon: FolderOpen,      label: "Projects" },
  { href: "/admin/skills",       icon: Code2,           label: "Skills" },
  { href: "/admin/experience",   icon: Briefcase,       label: "Experience" },
  { href: "/admin/achievements", icon: Trophy,          label: "Achievements" },
  { href: "/admin/messages",     icon: MessageSquare,   label: "Messages" },
  { href: "/admin/profile",      icon: User,            label: "Profile" },
];

export default function Sidebar({ unreadCount = 0 }: { unreadCount?: number }) {
  const path = usePathname();
  return (
    <aside className="adm-sidebar">
      <div className="adm-sidebar-logo">
        <div className="brand">
          <span className="brand-accent">Saif</span>
          <span className="brand-dot">.</span>
        </div>
        <p className="sub">Admin Panel</p>
      </div>

      <nav className="adm-nav">
        <p className="adm-nav-label">Navigation</p>
        {nav.map(({ href, icon: Icon, label }) => {
          const active = path === href || (href !== "/admin/dashboard" && path.startsWith(href));
          return (
            <Link key={href} href={href} className={`adm-nav-item${active ? " active" : ""}`}>
              <Icon size={16} />
              {label}
              {label === "Messages" && unreadCount > 0 && (
                <span className="adm-nav-badge">{unreadCount}</span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="adm-sidebar-footer">
        <Link href="/" target="_blank">
          <ExternalLink size={14} />
          View Portfolio
        </Link>
      </div>
    </aside>
  );
}
