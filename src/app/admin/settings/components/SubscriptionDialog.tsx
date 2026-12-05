
"use client";

import { useEffect, useState } from "react";
import {
  X,
  Plus,
  Trash2,
  Layers,
} from "lucide-react";

import "./SubscriptionDialog.scss";

export type SubscriptionDuration =
  | "Monthly"
  | "Quarterly"
  | "Half-Yearly"
  | "Yearly";

export interface SubscriptionPlan {
  id?: string;
  name: string;
  duration: SubscriptionDuration;
  price: number;
  description: string;
  features: string[];
  isActive: boolean;
}

interface SubscriptionDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (plan: SubscriptionPlan) => void;
  initialData?: SubscriptionPlan | null;
}

const INITIAL_FORM: SubscriptionPlan = {
  name: "",
  duration: "Monthly",
  price: 0,
  description: "",
  features: [],
  isActive: true,
};

export default function SubscriptionDialog({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}: SubscriptionDialogProps) {
  const [formData, setFormData] =
    useState<SubscriptionPlan>(INITIAL_FORM);

  const [featureInput, setFeatureInput] = useState("");

  useEffect(() => {
    if (isOpen) {
      setFormData(initialData ?? INITIAL_FORM);
      setFeatureInput("");
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const handleChange = (
    field: keyof SubscriptionPlan,
    value: string | number | boolean
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleAddFeature = () => {
    const feature = featureInput.trim();

    if (!feature) return;

    if (
      formData.features.some(
        (item) => item.toLowerCase() === feature.toLowerCase()
      )
    ) {
      return;
    }

    setFormData((prev) => ({
      ...prev,
      features: [...prev.features, feature],
    }));

    setFeatureInput("");
  };

  const handleRemoveFeature = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      features: prev.features.filter(
        (_, featureIndex) => featureIndex !== index
      ),
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formData.name.trim() || formData.price < 0) return;

    onSubmit({
      ...formData,
      name: formData.name.trim(),
      description: formData.description.trim(),
    });
  };

  return (
    <div
      className="subscription-dialog__overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="subscription-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="subscription-dialog-title"
      >
        <div className="subscription-dialog__header">
          <div className="subscription-dialog__heading">
            <div className="subscription-dialog__heading-icon">
              <Layers size={21} />
            </div>

            <div>
              <h2 id="subscription-dialog-title">
                {initialData ? "Edit Subscription Plan" : "Add Subscription Plan"}
              </h2>
              <p>
                Configure plan pricing, duration and features.
              </p>
            </div>
          </div>

          <button
            type="button"
            className="subscription-dialog__close"
            onClick={onClose}
            aria-label="Close dialog"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="subscription-dialog__body">

            {/* Plan Name */}
            <div className="subscription-dialog__field">
              <label htmlFor="planName">
                Plan Name <span>*</span>
              </label>

              <input
                id="planName"
                type="text"
                placeholder="e.g. Pro"
                value={formData.name}
                onChange={(e) =>
                  handleChange("name", e.target.value)
                }
                required
              />
            </div>

            {/* Duration and Price */}
            <div className="subscription-dialog__grid">
              <div className="subscription-dialog__field">
                <label htmlFor="planDuration">
                  Duration <span>*</span>
                </label>

                <select
                  id="planDuration"
                  value={formData.duration}
                  onChange={(e) =>
                    handleChange(
                      "duration",
                      e.target.value as SubscriptionDuration
                    )
                  }
                >
                  <option value="Monthly">Monthly</option>
                  <option value="Quarterly">Quarterly</option>
                  <option value="Half-Yearly">Half-Yearly</option>
                  <option value="Yearly">Yearly</option>
                </select>
              </div>

              <div className="subscription-dialog__field">
                <label htmlFor="planPrice">
                  Price (INR) <span>*</span>
                </label>

                <input
                  id="planPrice"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={formData.price}
                  onChange={(e) =>
                    handleChange(
                      "price",
                      Number(e.target.value)
                    )
                  }
                  required
                />
              </div>
            </div>

            {/* Plan Status */}
            <div className="subscription-dialog__status">
              <label className="subscription-dialog__switch">
                <input
                  type="checkbox"
                  checked={formData.isActive}
                  onChange={(e) =>
                    handleChange("isActive", e.target.checked)
                  }
                />

                <span className="subscription-dialog__switch-track" />
              </label>

              <div>
                <strong>Active Plan</strong>
                <p>Make this plan available to users.</p>
              </div>
            </div>

            {/* Description */}
            <div className="subscription-dialog__field">
              <label htmlFor="planDescription">
                Description
              </label>

              <textarea
                id="planDescription"
                rows={3}
                placeholder="Brief description of this plan..."
                value={formData.description}
                onChange={(e) =>
                  handleChange("description", e.target.value)
                }
              />
            </div>

            {/* Features */}
            <div className="subscription-dialog__field">
              <label>Plan Features</label>

              <div className="subscription-dialog__feature-input">
                <input
                  type="text"
                  placeholder="Enter a feature..."
                  value={featureInput}
                  onChange={(e) =>
                    setFeatureInput(e.target.value)
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddFeature();
                    }
                  }}
                />

                <button
                  type="button"
                  onClick={handleAddFeature}
                  disabled={!featureInput.trim()}
                >
                  <Plus size={17} />
                  Add
                </button>
              </div>

              <div className="subscription-dialog__features">
                {formData.features.map((feature, index) => (
                  <div
                    className="subscription-dialog__feature"
                    key={`${feature}-${index}`}
                  >
                    <span>{feature}</span>

                    <button
                      type="button"
                      onClick={() => handleRemoveFeature(index)}
                      aria-label={`Remove ${feature}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}

                {formData.features.length === 0 && (
                  <p className="subscription-dialog__empty">
                    No features added yet.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="subscription-dialog__footer">
            <button
              type="button"
              className="subscription-dialog__cancel"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="subscription-dialog__submit"
            >
              {initialData ? "Update Plan" : "Save Plan"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
