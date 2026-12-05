
"use client";

import { useState } from "react";
import "./subscription.scss";

import SubscriptionKpi, {
  SubscriptionKpiData,
} from "./components/SubscriptionKpi";

import SubscriptionTable from "./components/SubscriptionTable";

import {
  INITIAL_SUBSCRIPTION_USERS,
  SubscriptionUser,
} from "./constants/subscription";

const INITIAL_KPI_DATA: SubscriptionKpiData = {
  totalSubscribed: 512,
  activeSubscriptions: 428,
  expiringSoon: 62,
  expiredSubscriptions: 22,
};

const SubscriptionPage = () => {
  const [users, setUsers] = useState<SubscriptionUser[]>(
    INITIAL_SUBSCRIPTION_USERS
  );

  const [kpiData] = useState<SubscriptionKpiData>(
    INITIAL_KPI_DATA
  );

  // ================= VIEW SUBSCRIPTION =================

  const handleViewSubscription = (user: SubscriptionUser) => {
    console.log("Selected subscription:", user);
  };

  // ================= DELETE SUBSCRIPTION =================

  const handleDeleteSubscription = (id: string) => {
    setUsers((prev) =>
      prev.filter((user) => user.id !== id)
    );
  };

  return (
    <div className="subscription-page">
      {/* PAGE HEADER */}
      <div className="subscription-page__header">
      </div>

      {/* SUBSCRIPTION KPIs */}
      <section className="subscription-page__stats">
        <SubscriptionKpi data={kpiData} />
      </section>

      {/* SUBSCRIBED USERS TABLE */}
      <section className="subscription-page__table">
        <SubscriptionTable
          users={users}
          onView={handleViewSubscription}
          onDelete={handleDeleteSubscription}
        />
      </section>
    </div>
  );
};

export default SubscriptionPage;
