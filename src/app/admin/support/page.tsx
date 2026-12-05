
"use client";

import { useState } from "react";
import "./support.scss";

import SupportTabs, {
  SupportTabKey,
} from "./components/SupportTabs";

import UserSupportTable, {
  UserSupport,
} from "./components/UserSupportTable";

import GuestSupportTable, {
  GuestSupport,
  SupportStatus,
} from "./components/GuestSupportTable";

const SupportPage = () => {
  const [activeTab, setActiveTab] = useState<SupportTabKey>("user");

  const [userRequests, setUserRequests] = useState<UserSupport[]>([]);
  const [guestRequests, setGuestRequests] = useState<GuestSupport[]>([]);

  // ================= UPDATE USER STATUS =================

  const handleUserStatusUpdate = (
    id: string,
    status: SupportStatus
  ) => {
    setUserRequests((prev) =>
      prev.map((request) =>
        request.id === id
          ? { ...request, status }
          : request
      )
    );
  };

  // ================= DELETE USER REQUEST =================

  const handleUserDelete = (id: string) => {
    setUserRequests((prev) =>
      prev.filter((request) => request.id !== id)
    );
  };

  // ================= UPDATE GUEST STATUS =================

  const handleGuestStatusUpdate = (
    id: string,
    status: SupportStatus
  ) => {
    setGuestRequests((prev) =>
      prev.map((request) =>
        request.id === id
          ? { ...request, status }
          : request
      )
    );
  };

  // ================= DELETE GUEST REQUEST =================

  const handleGuestDelete = (id: string) => {
    setGuestRequests((prev) =>
      prev.filter((request) => request.id !== id)
    );
  };

  // ================= VIEW REQUEST =================

  const handleViewUser = (request: UserSupport) => {
    console.log("User support request:", request);
  };

  const handleViewGuest = (request: GuestSupport) => {
    console.log("Guest support request:", request);
  };

  return (
    <div className="support-page">
      {/* PAGE HEADER */}
      <div className="support-page__header">
        <div>
          <h1>Support Management</h1>
          <p>
            Manage and respond to user and guest support requests.
          </p>
        </div>
      </div>

      {/* SUPPORT TABS */}
      <div className="support-page__tabs">
        <SupportTabs
          activeTab={activeTab}
          onChange={setActiveTab}
        />
      </div>

      {/* TAB CONTENT */}
      <div className="support-page__content">
        {activeTab === "user" && (
          <div
            id="support-panel-user"
            role="tabpanel"
            aria-labelledby="support-tab-user"
          >
            <UserSupportTable
              requests={userRequests}
              onView={handleViewUser}
              onUpdateStatus={handleUserStatusUpdate}
              onDelete={handleUserDelete}
            />
          </div>
        )}

        {activeTab === "guest" && (
          <div
            id="support-panel-guest"
            role="tabpanel"
            aria-labelledby="support-tab-guest"
          >
            <GuestSupportTable
              requests={guestRequests}
              onView={handleViewGuest}
              onUpdateStatus={handleGuestStatusUpdate}
              onDelete={handleGuestDelete}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default SupportPage;
