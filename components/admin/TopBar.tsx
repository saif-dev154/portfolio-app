"use client";
import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";

export default function TopBar({ email }: { email: string }) {
  return (
    <header className="adm-topbar">
      <span className="adm-topbar-title">Admin Dashboard</span>
      <div className="adm-topbar-right">
        <div className="adm-topbar-user">
          <div className="adm-topbar-avatar">{email?.[0]?.toUpperCase() ?? "A"}</div>
          <span className="adm-topbar-email">{email}</span>
        </div>
        <button className="adm-topbar-signout" onClick={() => signOut({ callbackUrl: "/admin/login" })}>
          <LogOut size={13} />
          Sign Out
        </button>
      </div>
    </header>
  );
}
