
"use client";

import UserHeader from "../components/UserHeader";
import UserSidebar from "../components/UserSidebar";

import SupportHeader from "./components/SupportHeader";
import SupportRequestForm from "./components/SupportRequestForm";
import SupportTicketTable from "./components/SupportTicketTable";

import "./support.scss";

export default function SupportPage() {
  return (
    <div className="support-page">
      <UserHeader />

      <div className="support-page__layout">
        <UserSidebar />

        <main className="support-page__main">
          <div className="support-page__content">

            <SupportHeader />

            <div className="support-page__form-section">
              <SupportRequestForm />
            </div>

            <div className="support-page__tickets-section">
              <SupportTicketTable />
            </div>

            <footer className="support-page__footer">
              <p>© 2026 SimuNexa. All rights reserved.</p>

              <span>
                We are here to help you learn and build.
              </span>
            </footer>

          </div>
        </main>
      </div>
    </div>
  );
}
