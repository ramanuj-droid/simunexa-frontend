
"use client";

import { useRef } from "react";
import {
  Folder,
  Upload,
  Plus,
} from "lucide-react";

import "./ProjectHeader.scss";

interface ProjectHeaderProps {
  onCreateProject?: () => void;
  onUploadFiles?: (files: File[]) => void;
}

export default function ProjectHeader({
  onCreateProject,
  onUploadFiles,
}: ProjectHeaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(event.target.files || []);

    if (files.length > 0) {
      onUploadFiles?.(files);
    }

    // Allow selecting the same file again.
    event.target.value = "";
  };

  return (
    <section className="project-header">
      <div className="project-header__info">
        <div className="project-header__icon">
          <Folder size={29} strokeWidth={1.8} />
        </div>

        <div className="project-header__text">
          <h1>My Projects</h1>
          <p>
            Organize your simulations, models, reports and project files.
          </p>
        </div>
      </div>

      <div className="project-header__actions">
        <input
          ref={fileInputRef}
          type="file"
          multiple
          hidden
          onChange={handleFileChange}
          accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.py,.js,.ts,.tsx,.json,.zip,.png,.jpg"
        />

        <button
          type="button"
          className="project-header__upload"
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload size={19} />
          <span>Upload</span>
        </button>

        <button
          type="button"
          className="project-header__create"
          onClick={onCreateProject}
        >
          <Plus size={21} />
          <span>New Project</span>
        </button>
      </div>
    </section>
  );
}
