
"use client";

import { useEffect, useState } from "react";
import {
  DEGREE_LEVELS,
  Degree,
  DegreeFormData,
  DegreeLevel,
} from "../constants/degree";
import "./DegreeDialog.scss";

interface DegreeDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: DegreeFormData) => void;
  initialData?: Degree | null;
}

const EMPTY_FORM: DegreeFormData = {
  name: "",
  code: "",
  level: "Undergraduate",
  duration: 4,
  description: "",
  isActive: true,
};

export default function DegreeDialog({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}: DegreeDialogProps) {
  const [formData, setFormData] =
    useState<DegreeFormData>(EMPTY_FORM);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    if (initialData) {
      const { id, ...data } = initialData;
      setFormData(data);
    } else {
      setFormData(EMPTY_FORM);
    }

    setError("");
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const updateField = <K extends keyof DegreeFormData>(
    field: K,
    value: DegreeFormData[K]
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formData.name.trim()) {
      setError("Degree name is required.");
      return;
    }

    if (!formData.code.trim()) {
      setError("Degree code is required.");
      return;
    }

    if (!Number.isFinite(formData.duration) || formData.duration <= 0) {
      setError("Duration must be greater than zero.");
      return;
    }

    onSubmit({
      ...formData,
      name: formData.name.trim(),
      code: formData.code.trim().toUpperCase(),
      description: formData.description.trim(),
    });
  };

  return (
    <div className="degree-dialog-overlay" onMouseDown={onClose}>
      <div
        className="degree-dialog"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="degree-dialog__header">
          <div>
            <h2>{initialData ? "Edit Degree" : "Add Degree"}</h2>
            <p>
              {initialData
                ? "Update degree information."
                : "Create a new degree programme."}
            </p>
          </div>

          <button
            type="button"
            className="degree-dialog__close"
            onClick={onClose}
            aria-label="Close dialog"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="degree-dialog__body">
            <div className="degree-form-group">
              <label htmlFor="degree-name">Degree Name *</label>
              <input
                id="degree-name"
                value={formData.name}
                onChange={(event) =>
                  updateField("name", event.target.value)
                }
                placeholder="e.g. Bachelor of Technology"
              />
            </div>

            <div className="degree-form-row">
              <div className="degree-form-group">
                <label htmlFor="degree-code">Degree Code *</label>
                <input
                  id="degree-code"
                  value={formData.code}
                  onChange={(event) =>
                    updateField(
                      "code",
                      event.target.value.toUpperCase()
                    )
                  }
                  placeholder="e.g. BTECH"
                />
              </div>

              <div className="degree-form-group">
                <label htmlFor="degree-level">Degree Level *</label>
                <select
                  id="degree-level"
                  value={formData.level}
                  onChange={(event) =>
                    updateField(
                      "level",
                      event.target.value as DegreeLevel
                    )
                  }
                >
                  {DEGREE_LEVELS.map((level) => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="degree-form-group">
              <label htmlFor="degree-duration">
                Duration (Years) *
              </label>
              <input
                id="degree-duration"
                type="number"
                min="0.5"
                max="10"
                step="0.5"
                value={formData.duration}
                onChange={(event) =>
                  updateField(
                    "duration",
                    Number(event.target.value)
                  )
                }
              />
            </div>

            <div className="degree-form-group">
              <label htmlFor="degree-description">Description</label>
              <textarea
                id="degree-description"
                rows={3}
                value={formData.description}
                onChange={(event) =>
                  updateField("description", event.target.value)
                }
                placeholder="Enter degree description..."
              />
            </div>

            <label className="degree-status-toggle">
              <input
                type="checkbox"
                checked={formData.isActive}
                onChange={(event) =>
                  updateField("isActive", event.target.checked)
                }
              />
              <span>Active degree</span>
            </label>

            {error && <p className="degree-dialog__error">{error}</p>}
          </div>

          <div className="degree-dialog__footer">
            <button
              type="button"
              className="degree-btn degree-btn--secondary"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="degree-btn degree-btn--primary">
              {initialData ? "Update Degree" : "Create Degree"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
