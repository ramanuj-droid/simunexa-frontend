
"use client";

import { useEffect, useState, type FormEvent, type ChangeEvent } from "react";
import { X, Plus } from "lucide-react";

import {
  UNIT_CATEGORIES,
  type Unit,
  type UnitFormData,
  type UnitCategory,
} from "../constants/unit";

import "./UnitDialog.scss";

interface UnitDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: UnitFormData) => void;
  initialData?: Unit | null;
}

const INITIAL_FORM: UnitFormData = {
  name: "",
  symbol: "",
  category: "Length",
  description: "",
  isActive: true,
};

export default function UnitDialog({
  isOpen,
  onClose,
  onSubmit,
  initialData = null,
}: UnitDialogProps) {
  const [formData, setFormData] = useState<UnitFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<keyof UnitFormData, string>>
  >({});

  const isEditing = Boolean(initialData);

  useEffect(() => {
    if (!isOpen) return;

    setFormData(
      initialData
        ? {
            name: initialData.name,
            symbol: initialData.symbol,
            category: initialData.category,
            description: initialData.description,
            isActive: initialData.isActive,
          }
        : INITIAL_FORM
    );

    setErrors({});
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;

    const nextValue =
      type === "checkbox"
        ? (e.target as HTMLInputElement).checked
        : value;

    setFormData((prev) => ({
      ...prev,
      [name]: nextValue,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors: Partial<Record<keyof UnitFormData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Unit name is required";
    }

    if (!formData.symbol.trim()) {
      newErrors.symbol = "Unit symbol is required";
    }

    if (!formData.category) {
      newErrors.category = "Please select a category";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) return;

    onSubmit({
      ...formData,
      name: formData.name.trim(),
      symbol: formData.symbol.trim(),
      description: formData.description.trim(),
    });
  };

  return (
    <div
      className="unit-dialog__overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="unit-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="unit-dialog-title"
      >
        <div className="unit-dialog__header">
          <div>
            <h2 id="unit-dialog-title">
              {isEditing ? "Edit Unit" : "Add New Unit"}
            </h2>
            <p>
              {isEditing
                ? "Update the engineering measurement unit."
                : "Create a new engineering measurement unit."}
            </p>
          </div>

          <button
            type="button"
            className="unit-dialog__close"
            onClick={onClose}
            aria-label="Close dialog"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="unit-dialog__body">
            <div className="unit-dialog__field">
              <label htmlFor="unit-name">
                Unit Name <span>*</span>
              </label>
              <input
                id="unit-name"
                name="name"
                type="text"
                placeholder="e.g. Meter"
                value={formData.name}
                onChange={handleChange}
              />
              {errors.name && (
                <small className="unit-dialog__error">
                  {errors.name}
                </small>
              )}
            </div>

            <div className="unit-dialog__row">
              <div className="unit-dialog__field">
                <label htmlFor="unit-symbol">
                  Symbol <span>*</span>
                </label>
                <input
                  id="unit-symbol"
                  name="symbol"
                  type="text"
                  placeholder="e.g. m"
                  value={formData.symbol}
                  onChange={handleChange}
                />
                {errors.symbol && (
                  <small className="unit-dialog__error">
                    {errors.symbol}
                  </small>
                )}
              </div>

              <div className="unit-dialog__field">
                <label htmlFor="unit-category">
                  Category <span>*</span>
                </label>
                <select
                  id="unit-category"
                  name="category"
                  value={formData.category}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      category: e.target.value as UnitCategory,
                    }))
                  }
                >
                  {UNIT_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <small className="unit-dialog__error">
                    {errors.category}
                  </small>
                )}
              </div>
            </div>

            <div className="unit-dialog__field">
              <label htmlFor="unit-description">Description</label>
              <textarea
                id="unit-description"
                name="description"
                rows={3}
                placeholder="Enter a short description..."
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            <div className="unit-dialog__status">
              <div>
                <strong>Unit Status</strong>
                <p>Make this unit available across the platform.</p>
              </div>

              <label className="unit-dialog__switch">
                <input
                  type="checkbox"
                  name="isActive"
                  checked={formData.isActive}
                  onChange={handleChange}
                />
                <span />
              </label>
            </div>
          </div>

          <div className="unit-dialog__footer">
            <button
              type="button"
              className="unit-dialog__cancel"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="unit-dialog__submit">
              {isEditing ? (
                "Save Changes"
              ) : (
                <>
                  <Plus size={17} />
                  Add Unit
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
