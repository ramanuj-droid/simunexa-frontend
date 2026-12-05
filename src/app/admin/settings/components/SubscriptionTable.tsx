
"use client";

import { useMemo, useState } from "react";

import {
  Layers,
  Users,
  IndianRupee,
  TrendingUp,
  Search,
  Plus,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  INITIAL_SUBSCRIPTION_PLANS,
  SUBSCRIPTION_ITEMS_PER_PAGE,
} from "../constants/subscription";

import "./SubscriptionTable.scss";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const getMonthlyEquivalent = (plan) => {
  const months = {
    Monthly: 1,
    Quarterly: 3,
    "Half-Yearly": 6,
    Yearly: 12,
  };

  return plan.price / (months[plan.duration] || 1);
};

export default function SubscriptionTable({
  plans = INITIAL_SUBSCRIPTION_PLANS,
  onAdd,
  onEdit,
  onDelete,
}) {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // KPI calculations
  const totalPlans = plans.length;

  const activePlans = plans.filter(
    (plan) => plan.isActive
  );

  const activeSubscribers = activePlans.reduce(
    (total, plan) => total + (plan.subscribers || 0),
    0
  );

  const monthlyRevenue = activePlans.reduce(
    (total, plan) =>
      total +
      getMonthlyEquivalent(plan) * (plan.subscribers || 0),
    0
  );

  const kpiData = [
    {
      id: 1,
      title: "Total Plans",
      value: totalPlans,
      icon: Layers,
      color: "orange",
    },
    {
      id: 2,
      title: "Active Subscribers",
      value: activeSubscribers.toLocaleString("en-IN"),
      icon: Users,
      color: "blue",
    },
    {
      id: 3,
      title: "Estimated Monthly Revenue",
      value: formatCurrency(monthlyRevenue),
      icon: IndianRupee,
      color: "green",
    },
    {
      id: 4,
      title: "Active Plans",
      value: activePlans.length,
      icon: TrendingUp,
      color: "purple",
    },
  ];

  // Search
  const filteredPlans = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    return plans.filter((plan) => {
      return (
        plan.name.toLowerCase().includes(searchValue) ||
        plan.description.toLowerCase().includes(searchValue) ||
        plan.duration.toLowerCase().includes(searchValue)
      );
    });
  }, [plans, search]);

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(
      filteredPlans.length / SUBSCRIPTION_ITEMS_PER_PAGE
    )
  );

  const paginatedPlans = filteredPlans.slice(
    (currentPage - 1) * SUBSCRIPTION_ITEMS_PER_PAGE,
    currentPage * SUBSCRIPTION_ITEMS_PER_PAGE
  );

  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleDelete = (plan) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the "${plan.name}" plan?`
    );

    if (confirmed) {
      onDelete?.(plan);
    }
  };

  return (
    <section className="subscription-table">

      {/* Header */}
      <div className="subscription-table__header">
        <div>
          <h2>Subscription Plans</h2>
          <p>
            Create and manage subscription plans for your platform.
          </p>
        </div>

        <div className="subscription-table__header-actions">
          <div className="subscription-table__search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search plans..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
            />
          </div>

          <button
            type="button"
            className="subscription-table__add-button"
            onClick={onAdd}
          >
            <Plus size={19} />
            Add Plan
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="subscription-table__kpis">
        {kpiData.map((item) => {
          const Icon = item.icon;

          return (
            <div
              className={`subscription-table__kpi subscription-table__kpi--${item.color}`}
              key={item.id}
            >
              <div className="subscription-table__kpi-icon">
                <Icon size={23} />
              </div>

              <div className="subscription-table__kpi-content">
                <p>{item.title}</p>
                <h3>{item.value}</h3>
              </div>
            </div>
          );
        })}
      </div>

      {/* Table */}
      <div className="subscription-table__wrapper">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Plan Name</th>
              <th>Duration</th>
              <th>Price</th>
              <th>Subscribers</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {paginatedPlans.length > 0 ? (
              paginatedPlans.map((plan, index) => (
                <tr key={plan.id}>
                  <td>
                    {(currentPage - 1) *
                      SUBSCRIPTION_ITEMS_PER_PAGE +
                      index +
                      1}
                  </td>

                  <td>
                    <div className="subscription-table__plan">
                      <strong>{plan.name}</strong>
                      <span>{plan.description}</span>
                    </div>
                  </td>

                  <td>
                    <span
                      className={`subscription-table__duration subscription-table__duration--${plan.duration.toLowerCase().replace("-", "")}`}
                    >
                      {plan.duration}
                    </span>
                  </td>

                  <td className="subscription-table__price">
                    {formatCurrency(plan.price)}
                  </td>

                  <td>
                    <div className="subscription-table__subscribers">
                      <Users size={16} />
                      <span>
                        {(plan.subscribers || 0).toLocaleString("en-IN")}
                      </span>
                    </div>
                  </td>

                  <td>
                    <span
                      className={`subscription-table__status ${
                        plan.isActive
                          ? "subscription-table__status--active"
                          : "subscription-table__status--inactive"
                      }`}
                    >
                      <span />
                      {plan.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>

                  <td>
                    <div className="subscription-table__actions">
                      <button
                        type="button"
                        className="subscription-table__action subscription-table__action--edit"
                        title="Edit plan"
                        aria-label={`Edit ${plan.name}`}
                        onClick={() => onEdit?.(plan)}
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        type="button"
                        className="subscription-table__action subscription-table__action--delete"
                        title="Delete plan"
                        aria-label={`Delete ${plan.name}`}
                        onClick={() => handleDelete(plan)}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={7}
                  className="subscription-table__empty"
                >
                  No subscription plans found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="subscription-table__pagination">
        <p>
          Showing{" "}
          {filteredPlans.length === 0
            ? 0
            : (currentPage - 1) *
                SUBSCRIPTION_ITEMS_PER_PAGE +
              1}
          {" - "}
          {Math.min(
            currentPage * SUBSCRIPTION_ITEMS_PER_PAGE,
            filteredPlans.length
          )}{" "}
          of {filteredPlans.length} plans
        </p>

        <div className="subscription-table__pagination-actions">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() =>
              setCurrentPage((prev) => Math.max(1, prev - 1))
            }
            aria-label="Previous page"
          >
            <ChevronLeft size={18} />
          </button>

          <span className="subscription-table__page-number">
            {currentPage}
          </span>

          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() =>
              setCurrentPage((prev) =>
                Math.min(totalPages, prev + 1)
              )
            }
            aria-label="Next page"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

    </section>
  );
}
