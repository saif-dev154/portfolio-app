import "./admin.css";
import { SessionProvider } from "next-auth/react";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Sidebar from "@/components/admin/Sidebar";
import TopBar from "@/components/admin/TopBar";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  if (!session) {
    return (
      <SessionProvider>
        <div className="adm" style={{ background: "#0f0f14", minHeight: "100vh" }}>
          {children}
        </div>
      </SessionProvider>
    );
  }

  const unreadCount = await prisma.message.count({ where: { read: false } });

  return (
    <SessionProvider session={session}>
      <div className="adm adm-wrap">
        <Sidebar unreadCount={unreadCount} />
        <div className="adm-content">
          <TopBar email={session.user?.email ?? ""} />
          <main className="adm-main">{children}</main>
        </div>
      </div>
    </SessionProvider>
  );
}
