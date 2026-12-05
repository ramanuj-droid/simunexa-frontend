
import type { Metadata } from "next";

import AdminSidebar from "./components/AdminSidebar";
import AdminHeader from "./components/AdminHeader";
import "./admin-layout.scss";

export const metadata: Metadata = {
  title: "SimuNexa Admin",
  description: "SimuNexa Administration Dashboard",
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="admin-layout">
      <AdminSidebar />

      <div className="admin-layout__main">
        <AdminHeader />

        <main className="admin-layout__content">
          {children}
        </main>
      </div>
    </div>
  );
}
