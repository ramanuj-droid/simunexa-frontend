
"use client";

import { useEffect, useRef, useState } from "react";
import "./EditorDialog.scss";

export interface EditorSubject {
  id: string;
  name: string;
}

export interface EditorContent {
  id?: string;
  subjectId: string;
  title: string;
  content: string;
}

interface EditorDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: EditorContent) => void;
  subjects: EditorSubject[];
  initialData?: EditorContent | null;
}

const EditorDialog = ({
  isOpen,
  onClose,
  onSubmit,
  subjects,
  initialData,
}: EditorDialogProps) => {
  const editorRef = useRef<HTMLDivElement>(null);

  const [subjectId, setSubjectId] = useState("");
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    setSubjectId(initialData?.subjectId || "");
    setTitle(initialData?.title || "");
    setError("");

    if (editorRef.current) {
      editorRef.current.innerHTML = initialData?.content || "";
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const format = (command: string, value?: string) => {
    editorRef.current?.focus();
    document.execCommand(command, false, value);
  };

  const insertLink = () => {
    const url = window.prompt("Enter link URL:");

    if (!url) return;

    const safeUrl = /^(https?:\/\/|mailto:)/i.test(url)
      ? url
      : `https://${url}`;

    format("createLink", safeUrl);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const content = editorRef.current?.innerHTML.trim() || "";
    const textContent = editorRef.current?.innerText.trim() || "";

    if (!subjectId || !title.trim() || !textContent) {
      setError("Please complete all fields.");
      return;
    }

    onSubmit({
      id: initialData?.id,
      subjectId,
      title: title.trim(),
      content,
    });
  };

  return (
    <div className="editor-dialog-overlay" onMouseDown={onClose}>
      <div
        className="editor-dialog"
        onMouseDown={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <div className="editor-dialog__header">
          <div>
            <h2>{initialData ? "Edit Content" : "Add Content"}</h2>
            <p>Add academic content under a subject.</p>
          </div>

          <button type="button" onClick={onClose} className="editor-close">
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="editor-dialog__body">
            <div className="editor-field">
              <label>Subject *</label>
              <select
                value={subjectId}
                onChange={(e) => setSubjectId(e.target.value)}
              >
                <option value="">Select subject</option>
                {subjects.map((subject) => (
                  <option key={subject.id} value={subject.id}>
                    {subject.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="editor-field">
              <label>Title *</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter content title"
              />
            </div>

            <div className="editor-field">
              <label>Content *</label>

              <div className="editor-toolbar">
                <button type="button" title="Bold" onClick={() => format("bold")}>
                  <b>B</b>
                </button>

                <button
                  type="button"
                  title="Bullet list"
                  onClick={() => format("insertUnorderedList")}
                >
                  • List
                </button>

                <button
                  type="button"
                  title="Numbered list"
                  onClick={() => format("insertOrderedList")}
                >
                  1. List
                </button>

                <button
                  type="button"
                  title="Insert link"
                  onClick={insertLink}
                >
                  <i className="ri-link" /> Link
                </button>
              </div>

              <div
                ref={editorRef}
                className="editor-rich-content"
                contentEditable
                suppressContentEditableWarning
                data-placeholder="Write your academic content here..."
              />
            </div>

            {error && <p className="editor-error">{error}</p>}
          </div>

          <div className="editor-dialog__footer">
            <button
              type="button"
              className="editor-btn editor-btn--cancel"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="editor-btn editor-btn--submit">
              {initialData ? "Update Content" : "Add Content"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditorDialog;
