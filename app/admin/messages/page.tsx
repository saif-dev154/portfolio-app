"use client";
import { useEffect, useState } from "react";
import { Trash2, MailOpen, Mail, ChevronDown, ChevronUp } from "lucide-react";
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

  if (loading) return <div className="flex items-center justify-center h-64"><LoadingSpinner size="lg" /></div>;

  const unread = messages.filter((m) => !m.read).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <h2 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>Messages</h2>
        {unread > 0 && (
          <span className="text-xs px-2.5 py-1 rounded-full text-white font-bold" style={{ backgroundColor: "var(--accent)" }}>
            {unread} unread
          </span>
        )}
      </div>

      <div className="space-y-3">
        {messages.length === 0 ? (
          <div className="text-center py-16" style={{ color: "var(--text-muted)" }}>No messages yet</div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className="rounded-2xl overflow-hidden"
              style={{
                backgroundColor: "var(--bg-card)",
                border: `1px solid ${msg.read ? "var(--border)" : "rgba(31,95,170,0.4)"}`,
              }}
            >
              {/* Header row */}
              <div
                className="flex items-center gap-4 px-6 py-4 cursor-pointer"
                onClick={() => handleExpand(msg)}
              >
                <div className="flex-shrink-0">
                  {msg.read
                    ? <MailOpen size={18} style={{ color: "var(--text-muted)" }} />
                    : <Mail size={18} style={{ color: "var(--accent)" }} />
                  }
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className={`font-semibold text-sm ${!msg.read ? "text-white" : ""}`} style={{ color: msg.read ? "var(--text-secondary)" : undefined }}>
                      {msg.name}
                    </span>
                    <span className="text-xs" style={{ color: "var(--text-muted)" }}>{msg.email}</span>
                    {!msg.read && (
                      <span className="text-xs px-2 py-0.5 rounded-full font-bold text-white" style={{ backgroundColor: "var(--accent)" }}>New</span>
                    )}
                  </div>
                  <p className="text-sm mt-0.5 truncate" style={{ color: "var(--text-muted)" }}>{msg.subject}</p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {new Date(msg.createdAt).toLocaleDateString()}
                  </span>
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleRead(msg); }}
                    className="p-1.5 rounded-lg text-xs"
                    style={{ color: "var(--text-muted)" }}
                    title={msg.read ? "Mark unread" : "Mark read"}
                  >
                    {msg.read ? <Mail size={14} /> : <MailOpen size={14} />}
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleDelete(msg.id); }}
                    className="p-1.5 rounded-lg"
                    style={{ color: "var(--danger)" }}
                  >
                    <Trash2 size={14} />
                  </button>
                  {expanded === msg.id ? <ChevronUp size={16} style={{ color: "var(--text-muted)" }} /> : <ChevronDown size={16} style={{ color: "var(--text-muted)" }} />}
                </div>
              </div>

              {/* Expanded content */}
              {expanded === msg.id && (
                <div className="px-6 pb-6 pt-0">
                  <div className="p-4 rounded-xl" style={{ backgroundColor: "var(--bg-secondary)", borderTop: "1px solid var(--border)" }}>
                    <p className="text-sm leading-relaxed whitespace-pre-wrap" style={{ color: "var(--text-secondary)" }}>
                      {msg.message}
                    </p>
                  </div>
                  <div className="flex gap-3 mt-4">
                    <a
                      href={`mailto:${msg.email}?subject=Re: ${msg.subject}`}
                      className="px-4 py-2 rounded-xl text-sm font-medium text-white"
                      style={{ backgroundColor: "var(--accent)" }}
                    >
                      Reply via Email
                    </a>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
