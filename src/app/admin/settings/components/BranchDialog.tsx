
"use client";

import { useEffect, useState, type FormEvent, type ChangeEvent } from "react";
import { X, Plus } from "lucide-react";

import type { Branch, BranchFormData } from "../constants/branch";

import "./BranchDialog.scss";

interface BranchDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: BranchFormData) => void;
  initialData?: Branch | null;
}

const INITIAL_FORM: BranchFormData = {
  name: "",
  code: "",
  description: "",
  isActive: true,
};

export default function BranchDialog({
  isOpen,
  onClose,
  onSubmit,
  initialData = null,
}: BranchDialogProps) {
  const [formData, setFormData] = useState<BranchFormData>(INITIAL_FORM);

  const [errors, setErrors] = useState<
    Partial<Record<keyof BranchFormData, string>>
  >({});

  const isEditing = Boolean(initialData);

  useEffect(() => {
    if (!isOpen) return;

    setFormData(
      initialData
        ? {
            name: initialData.name,
            code: initialData.code,
            description: initialData.description,
            isActive: initialData.isActive,
          }
        : INITIAL_FORM
    );

    setErrors({});
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;

    const nextValue =
      type === "checkbox"
        ? (e.target as HTMLInputElement).checked
        : name === "code"
          ? value.toUpperCase()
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
    const newErrors: Partial<
      Record<keyof BranchFormData, string>
    > = {};

    if (!formData.name.trim()) {
      newErrors.name = "Branch name is required";
    }

    if (!formData.code.trim()) {
      newErrors.code = "Branch code is required";
    } else if (!/^[A-Z0-9-]+$/.test(formData.code.trim())) {
      newErrors.code = "Use only uppercase letters, numbers or hyphens";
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
      code: formData.code.trim().toUpperCase(),
      description: formData.description.trim(),
    });
  };

  return (
    <div
      className="branch-dialog__overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="branch-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="branch-dialog-title"
      >
        <div className="branch-dialog__header">
          <div>
            <h2 id="branch-dialog-title">
              {isEditing ? "Edit Branch" : "Add New Branch"}
            </h2>

            <p>
              {isEditing
                ? "Update engineering branch information."
                : "Add a new engineering discipline to SimuNexa."}
            </p>
          </div>

          <button
            type="button"
            className="branch-dialog__close"
            onClick={onClose}
            aria-label="Close dialog"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="branch-dialog__body">
            <div className="branch-dialog__field">
              <label htmlFor="branch-name">
                Branch Name <span>*</span>
              </label>

              <input
                id="branch-name"
                name="name"
                type="text"
                placeholder="e.g. Mechanical Engineering"
                value={formData.name}
                onChange={handleChange}
              />

              {errors.name && (
                <small className="branch-dialog__error">
                  {errors.name}
                </small>
              )}
            </div>

            <div className="branch-dialog__field">
              <label htmlFor="branch-code">
                Branch Code <span>*</span>
              </label>

              <input
                id="branch-code"
                name="code"
                type="text"
                placeholder="e.g. ME"
                value={formData.code}
                onChange={handleChange}
              />

              {errors.code && (
                <small className="branch-dialog__error">
                  {errors.code}
                </small>
              )}
            </div>

            <div className="branch-dialog__field">
              <label htmlFor="branch-description">
                Description
              </label>

              <textarea
                id="branch-description"
                name="description"
                rows={4}
                placeholder="Describe this engineering discipline..."
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            <div className="branch-dialog__status">
              <div>
                <strong>Branch Status</strong>
                <p>
                  Active branches can be used throughout the platform.
                </p>
              </div>

              <label className="branch-dialog__switch">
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

          <div className="branch-dialog__footer">
            <button
              type="button"
              className="branch-dialog__cancel"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="branch-dialog__submit">
              {isEditing ? (
                "Save Changes"
              ) : (
                <>
                  <Plus size={17} />
                  Add Branch
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
