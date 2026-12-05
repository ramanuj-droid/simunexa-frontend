
"use client";

import "./SubscriptionKpi.scss";

export interface SubscriptionKpiData {
  totalSubscribed: number;
  activeSubscriptions: number;
  expiringSoon: number;
  expiredSubscriptions: number;
}

interface SubscriptionKpiProps {
  data: SubscriptionKpiData;
}

const SubscriptionKpi = ({ data }: SubscriptionKpiProps) => {
  const kpis = [
    {
      id: "total",
      title: "Subscribed Users",
      value: data.totalSubscribed,
      icon: "ri-group-line",
      variant: "orange",
    },
    {
      id: "active",
      title: "Active Subscriptions",
      value: data.activeSubscriptions,
      icon: "ri-checkbox-circle-line",
      variant: "green",
    },
    {
      id: "expiring",
      title: "Expiring Soon",
      value: data.expiringSoon,
      icon: "ri-time-line",
      variant: "yellow",
    },
    {
      id: "expired",
      title: "Expired Subscriptions",
      value: data.expiredSubscriptions,
      icon: "ri-close-circle-line",
      variant: "red",
    },
  ];

  return (
    <div className="subscription-kpi-grid">
      {kpis.map((kpi) => (
        <div
          className="subscription-kpi-card"
          key={kpi.id}
        >
          <div
            className={`subscription-kpi-card__icon subscription-kpi-card__icon--${kpi.variant}`}
          >
            <i className={kpi.icon} />
          </div>

          <div className="subscription-kpi-card__content">
            <h3>
              {kpi.value.toLocaleString("en-IN")}
            </h3>
            <p>{kpi.title}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SubscriptionKpi;
