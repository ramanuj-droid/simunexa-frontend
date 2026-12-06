
"use client";

import { useEffect, useState } from "react";
import {
  X,
  FolderPlus,
  Folder,
  Lock,
  Users,
} from "lucide-react";

import "./CreateProjectDialog.scss";

export interface CreateProjectData {
  name: string;
  description: string;
  branch: string;
  visibility: "private" | "shared";
}

interface CreateProjectDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (data: CreateProjectData) => void;
}

const branches = [
  "Computer Science & Engineering",
  "Mechanical Engineering",
  "Electrical Engineering",
  "Electronics & Communication",
  "Civil Engineering",
  "Chemical Engineering",
  "Aerospace Engineering",
  "Biomedical Engineering",
  "Automobile Engineering",
  "Other",
];

export default function CreateProjectDialog({
  isOpen,
  onClose,
  onCreate,
}: CreateProjectDialogProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [branch, setBranch] = useState("");
  const [visibility, setVisibility] = useState<
    "private" | "shared"
  >("private");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) {
      setName("");
      setDescription("");
      setBranch("");
      setVisibility("private");
      setError("");
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim()) {
      setError("Please enter a project name.");
      return;
    }

    if (!branch) {
      setError("Please select an engineering branch.");
      return;
    }

    onCreate({
      name: name.trim(),
      description: description.trim(),
      branch,
      visibility,
    });
  };

  return (
    <div
      className="create-project-dialog__overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="create-project-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-project-title"
      >
        <div className="create-project-dialog__header">
          <div className="create-project-dialog__heading">
            <div className="create-project-dialog__icon">
              <FolderPlus size={23} />
            </div>

            <div>
              <h2 id="create-project-title">Create New Project</h2>
              <p>Set up a workspace for your engineering work.</p>
            </div>
          </div>

          <button
            type="button"
            className="create-project-dialog__close"
            onClick={onClose}
            aria-label="Close dialog"
          >
            <X size={20} />
          </button>
        </div>

        <form
          className="create-project-dialog__form"
          onSubmit={handleSubmit}
        >
          <div className="create-project-dialog__field">
            <label htmlFor="project-name">
              Project Name <span>*</span>
            </label>

            <input
              id="project-name"
              type="text"
              placeholder="e.g. Smart Irrigation System"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                setError("");
              }}
              maxLength={80}
              autoFocus
            />
          </div>

          <div className="create-project-dialog__field">
            <label htmlFor="project-description">
              Description
            </label>

            <textarea
              id="project-description"
              placeholder="Describe what you are building..."
              value={description}
              onChange={(event) =>
                setDescription(event.target.value)
              }
              rows={3}
              maxLength={500}
            />

            <small>{description.length}/500 characters</small>
          </div>

          <div className="create-project-dialog__field">
            <label htmlFor="project-branch">
              Engineering Branch <span>*</span>
            </label>

            <div className="create-project-dialog__select-wrapper">
              <Folder size={17} />

              <select
                id="project-branch"
                value={branch}
                onChange={(event) => {
                  setBranch(event.target.value);
                  setError("");
                }}
              >
                <option value="">Select your branch</option>

                {branches.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="create-project-dialog__field">
            <label>Project Visibility</label>

            <div className="create-project-dialog__visibility">
              <button
                type="button"
                className={
                  visibility === "private" ? "active" : ""
                }
                onClick={() => setVisibility("private")}
              >
                <Lock size={19} />

                <span>
                  <strong>Private</strong>
                  <small>Only you can access this project.</small>
                </span>

                <span className="radio-indicator" />
              </button>

              <button
                type="button"
                className={
                  visibility === "shared" ? "active" : ""
                }
                onClick={() => setVisibility("shared")}
              >
                <Users size={19} />

                <span>
                  <strong>Shared</strong>
                  <small>Collaborators can access this project.</small>
                </span>

                <span className="radio-indicator" />
              </button>
            </div>
          </div>

          {error && (
            <p className="create-project-dialog__error">
              {error}
            </p>
          )}

          <div className="create-project-dialog__footer">
            <button
              type="button"
              className="create-project-dialog__cancel"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="create-project-dialog__submit"
            >
              <FolderPlus size={17} />
              Create Project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
