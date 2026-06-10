"use client";
import { useEffect, useState } from "react";
import { Trash2, MailOpen, Mail, ChevronDown, ChevronUp, Inbox, MailCheck, ExternalLink } from "lucide-react";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import type { Message } from "@/types";

export default function AdminMessages() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);

  const fetchMessages = async () => {
    const res = await fetch("/api/messages");
    if (res.ok) setMessages((await res.json()).data);
    setLoading(false);
  };

  useEffect(() => { fetchMessages(); }, []);

  const toggleRead = async (msg: Message) => {
    await fetch(`/api/messages/${msg.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ read: !msg.read }),
    });
    fetchMessages();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this message?")) return;
    await fetch(`/api/messages/${id}`, { method: "DELETE" });
    fetchMessages();
  };

  const handleExpand = async (msg: Message) => {
    if (expanded === msg.id) {
      setExpanded(null);
    } else {
      setExpanded(msg.id);
      if (!msg.read) await toggleRead(msg);
    }
  };

  if (loading) return <div style={{ padding: "60px", textAlign: "center", color: "#44445a" }}><LoadingSpinner size="lg" /></div>;

  const unread = messages.filter((m) => !m.read).length;
  const total = messages.length;

  return (
    <div>
      {/* Header */}
      <div className="adm-page-header">
        <div>
          <h1 className="adm-page-title">Messages</h1>
          <p className="adm-page-sub">{total} total · {unread} unread</p>
        </div>
      </div>

      {/* Stats row */}
      <div className="adm-stats" style={{ marginBottom: "24px" }}>
        <div className="adm-stat">
          <div className="adm-stat-icon" style={{ background: "rgba(8,214,101,0.08)", border: "1px solid rgba(8,214,101,0.12)" }}>
            <Inbox size={20} color="#08d665" />
          </div>
          <div>
            <div className="adm-stat-label">Total Messages</div>
            <div className="adm-stat-value">{total}</div>
          </div>
        </div>
        <div className="adm-stat">
          <div className="adm-stat-icon" style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.12)" }}>
            <Mail size={20} color="#60a5fa" />
          </div>
          <div>
            <div className="adm-stat-label">Unread</div>
            <div className="adm-stat-value">{unread}</div>
          </div>
        </div>
        <div className="adm-stat">
          <div className="adm-stat-icon" style={{ background: "rgba(168,85,247,0.08)", border: "1px solid rgba(168,85,247,0.12)" }}>
            <MailCheck size={20} color="#c084fc" />
          </div>
          <div>
            <div className="adm-stat-label">Read</div>
            <div className="adm-stat-value">{total - unread}</div>
          </div>
        </div>
      </div>

      {/* Messages list */}
      {messages.length === 0 ? (
        <div className="adm-card" style={{ padding: "60px", textAlign: "center", color: "#44445a" }}>
          <Inbox size={36} style={{ margin: "0 auto 12px", opacity: 0.3 }} />
          <p style={{ fontSize: "14px" }}>No messages yet</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {messages.map((msg) => (
            <div
              key={msg.id}
              className="adm-card"
              style={{
                borderColor: !msg.read ? "rgba(59,130,246,0.3)" : undefined,
                overflow: "hidden",
              }}
            >
              {/* Row */}
              <div
                style={{
                  display: "flex", alignItems: "center", gap: "16px",
                  padding: "18px 22px", cursor: "pointer",
                  borderBottom: expanded === msg.id ? "1px solid rgba(255,255,255,0.06)" : "none",
                }}
                onClick={() => handleExpand(msg)}
              >
                {/* Icon */}
                <div style={{
                  width: "38px", height: "38px", borderRadius: "9px", flexShrink: 0,
                  background: msg.read ? "rgba(255,255,255,0.04)" : "rgba(59,130,246,0.1)",
                  border: `1px solid ${msg.read ? "rgba(255,255,255,0.08)" : "rgba(59,130,246,0.2)"}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  {msg.read
                    ? <MailOpen size={16} color="#44445a" />
                    : <Mail size={16} color="#60a5fa" />
                  }
                </div>

                {/* Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", marginBottom: "3px" }}>
                    <span style={{ fontSize: "14px", fontWeight: msg.read ? 500 : 700, color: msg.read ? "#8888a0" : "#e8e8f4" }}>
                      {msg.name}
                    </span>
                    <span style={{ fontSize: "12px", color: "#44445a" }}>{msg.email}</span>
                    {!msg.read && <span className="adm-badge adm-badge-blue" style={{ fontSize: "10px" }}>New</span>}
                  </div>
                  <p style={{ fontSize: "12.5px", color: "#55556a", margin: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {msg.subject}
                  </p>
                </div>

                {/* Right side */}
                <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
                  <span style={{ fontSize: "11.5px", color: "#44445a", marginRight: "4px" }}>
                    {new Date(msg.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </span>
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleRead(msg); }}
                    className="adm-btn adm-btn-icon link"
                    title={msg.read ? "Mark unread" : "Mark read"}
                  >
                    {msg.read ? <Mail size={13} /> : <MailOpen size={13} />}
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleDelete(msg.id); }}
                    className="adm-btn adm-btn-icon del"
                  >
                    <Trash2 size={13} />
                  </button>
                  <div style={{ color: "#44445a", marginLeft: "4px" }}>
                    {expanded === msg.id ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                  </div>
                </div>
              </div>

              {/* Expanded body */}
              {expanded === msg.id && (
                <div style={{ padding: "22px" }}>
                  <div style={{ marginBottom: "10px" }}>
                    <span style={{ fontSize: "10px", fontWeight: 700, color: "#44445a", textTransform: "uppercase", letterSpacing: "1.2px" }}>
                      Subject
                    </span>
                    <p style={{ fontSize: "13.5px", color: "#c0c0d0", marginTop: "5px", fontWeight: 600 }}>{msg.subject}</p>
                  </div>
                  <div style={{ marginBottom: "20px" }}>
                    <span style={{ fontSize: "10px", fontWeight: 700, color: "#44445a", textTransform: "uppercase", letterSpacing: "1.2px" }}>
                      Message
                    </span>
                    <div style={{
                      marginTop: "8px", padding: "16px 18px",
                      background: "#141420", borderRadius: "9px",
                      border: "1px solid rgba(255,255,255,0.06)",
                    }}>
                      <p style={{ fontSize: "13.5px", color: "#a0a0b8", lineHeight: "1.75", whiteSpace: "pre-wrap", margin: 0 }}>
                        {msg.message}
                      </p>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <a
                      href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(msg.subject)}`}
                      className="adm-btn adm-btn-primary adm-btn-sm"
                    >
                      <ExternalLink size={12} /> Reply via Email
                    </a>
                    <button
                      onClick={() => handleDelete(msg.id)}
                      className="adm-btn adm-btn-danger adm-btn-sm"
                    >
                      <Trash2 size={12} /> Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
