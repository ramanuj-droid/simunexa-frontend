
"use client";

import { useState } from "react";
import {
  Send,
  FileText,
  LayoutGrid,
  Pencil,
  Paperclip,
  Flag,
} from "lucide-react";

import "./SupportRequestForm.scss";

export default function SupportRequestForm() {
  const initialForm = {
    subject: "",
    category: "",
    description: "",
    priority: "",
  };

  const [form, setForm] = useState(initialForm);
  const [attachment, setAttachment] = useState<File | null>(null);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleClear = () => {
    setForm(initialForm);
    setAttachment(null);

    const fileInput = document.getElementById(
      "support-attachment"
    ) as HTMLInputElement | null;

    if (fileInput) fileInput.value = "";
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    console.log("Support Request:", {
      ...form,
      attachment,
    });
  };

  return (
    <section className="support-form-section">
      <div className="support-form-section__heading">
        <Send size={22} />
        <h2>Submit a Support Request</h2>
      </div>

      <form
        className="support-form"
        onSubmit={handleSubmit}
      >
        <div className="support-form__grid">

          {/* Subject */}
          <div className="support-form__field">
            <label htmlFor="support-subject">
              Subject <span>*</span>
            </label>

            <div className="support-form__input-wrapper">
              <FileText size={18} />

              <input
                id="support-subject"
                type="text"
                name="subject"
                placeholder="e.g., Simulation not working"
                value={form.subject}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Category */}
          <div className="support-form__field">
            <label htmlFor="support-category">
              Category <span>*</span>
            </label>

            <div className="support-form__input-wrapper">
              <LayoutGrid size={18} />

              <select
                id="support-category"
                name="category"
                value={form.category}
                onChange={handleChange}
                required
              >
                <option value="">Select a category</option>
                <option value="tools">Tools</option>
                <option value="simulations">Simulations</option>
                <option value="formula-sheet">Formula Sheet</option>
                <option value="projects">Projects</option>
                <option value="account">Account & Login</option>
                <option value="billing">Billing & Payments</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div className="support-form__field support-form__field--full">
            <label htmlFor="support-description">
              Description <span>*</span>
            </label>

            <div className="support-form__textarea-wrapper">
              <Pencil size={18} />

              <textarea
                id="support-description"
                name="description"
                placeholder="Describe your issue or question in detail..."
                value={form.description}
                onChange={handleChange}
                rows={4}
                required
              />
            </div>
          </div>

          {/* Attachment */}
          <div className="support-form__field">
            <label htmlFor="support-attachment">
              Attachment <small>(Optional)</small>
            </label>

            <div className="support-form__file-wrapper">
              <Paperclip size={18} />

              <input
                id="support-attachment"
                type="file"
                accept=".png,.jpg,.jpeg,.pdf,.doc,.docx,.txt"
                onChange={(e) =>
                  setAttachment(e.target.files?.[0] || null)
                }
              />
            </div>

            <small className="support-form__hint">
              Maximum file size: 5 MB
            </small>
          </div>

          {/* Priority */}
          <div className="support-form__field">
            <label htmlFor="support-priority">
              Priority <span>*</span>
            </label>

            <div className="support-form__input-wrapper">
              <Flag size={18} />

              <select
                id="support-priority"
                name="priority"
                value={form.priority}
                onChange={handleChange}
                required
              >
                <option value="">Select priority</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="support-form__actions">
          <button
            type="button"
            className="support-form__clear"
            onClick={handleClear}
          >
            Clear
          </button>

          <button
            type="submit"
            className="support-form__submit"
          >
            <Send size={17} />
            Submit Request
          </button>
        </div>
      </form>
    </section>
  );
}
