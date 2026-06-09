import { prisma } from "@/lib/prisma";
import { FolderOpen, MessageSquare, MailOpen, Code2, Plus } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const [projects, messages, unread, skills, recent] = await Promise.all([
    prisma.project.count(),
    prisma.message.count(),
    prisma.message.count({ where: { read: false } }),
    prisma.skill.count(),
    prisma.message.findMany({ take: 5, orderBy: { createdAt: "desc" } }),
  ]);

  const stats = [
    { label: "Total Projects",  value: projects, icon: FolderOpen,    color: "#3b82f6", bg: "rgba(59,130,246,0.12)" },
    { label: "Total Messages",  value: messages, icon: MessageSquare, color: "#a855f7", bg: "rgba(168,85,247,0.12)" },
    { label: "Unread Messages", value: unread,   icon: MailOpen,      color: "#ef4444", bg: "rgba(239,68,68,0.12)"  },
    { label: "Total Skills",    value: skills,   icon: Code2,         color: "#08d665", bg: "rgba(8,214,101,0.12)"  },
  ];

  return (
    <div>
      <div className="adm-page-header">
        <div>
          <h1 className="adm-page-title">Overview</h1>
          <p className="adm-page-sub">Welcome back, Saif.</p>
        </div>
      </div>

      {/* Stats */}
      <div className="adm-stats">
        {stats.map(({ label, value, icon: Icon, color, bg }) => (
          <div className="adm-stat" key={label}>
            <div className="adm-stat-icon" style={{ background: bg }}>
              <Icon size={20} style={{ color }} />
            </div>
            <div>
              <div className="adm-stat-label">{label}</div>
              <div className="adm-stat-value">{value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="adm-actions-row">
        <Link href="/admin/projects/new" className="adm-btn adm-btn-primary">
          <Plus size={15} /> Add Project
        </Link>
        <Link href="/admin/messages" className="adm-btn adm-btn-ghost">
          <MessageSquare size={15} /> View Messages
          {unread > 0 && <span className="adm-nav-badge">{unread}</span>}
        </Link>
      </div>

      {/* Recent messages */}
      <div className="adm-card">
        <div className="adm-card-header">Recent Messages</div>
        {recent.length === 0 ? (
          <div style={{ padding: "40px", textAlign: "center", color: "#44445a", fontSize: "13px" }}>
            No messages yet
          </div>
        ) : (
          <table className="adm-table">
            <thead>
              <tr>
                {["Name", "Email", "Subject", "Date", "Status"].map(h => <th key={h}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {recent.map(msg => (
                <tr key={msg.id}>
                  <td className="cell-title">{msg.name}</td>
                  <td>{msg.email}</td>
                  <td>{msg.subject}</td>
                  <td className="cell-muted">{new Date(msg.createdAt).toLocaleDateString()}</td>
                  <td>
                    <span className={`adm-badge ${msg.read ? "adm-badge-gray" : "adm-badge-green"}`}>
                      {msg.read ? "Read" : "Unread"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
