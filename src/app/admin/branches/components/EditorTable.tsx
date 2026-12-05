
"use client";

import { useMemo, useState } from "react";
import {
  EditorContent,
  EditorSubject,
} from "./EditorDialog";
import "./EditorTable.scss";

interface EditorTableProps {
  contents: EditorContent[];
  subjects: EditorSubject[];
  onEdit: (content: EditorContent) => void;
  onDelete: (id: string) => void;
}

const ITEMS_PER_PAGE = 5;

const EditorTable = ({
  contents,
  subjects,
  onEdit,
  onDelete,
}: EditorTableProps) => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const getSubjectName = (subjectId: string) => {
    return (
      subjects.find((subject) => subject.id === subjectId)?.name ||
      "Unknown Subject"
    );
  };

  const filteredContents = useMemo(() => {
    const query = search.toLowerCase().trim();

    if (!query) return contents;

    return contents.filter((item) => {
      const subjectName = getSubjectName(item.subjectId).toLowerCase();

      return (
        item.title.toLowerCase().includes(query) ||
        subjectName.includes(query) ||
        item.content.toLowerCase().includes(query)
      );
    });
  }, [contents, subjects, search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredContents.length / ITEMS_PER_PAGE)
  );

  const paginatedContents = filteredContents.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleSearch = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleDelete = (id?: string) => {
    if (!id) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this content?"
    );

    if (confirmed) {
      onDelete(id);
    }
  };

  return (
    <div className="editor-table-container">
      {/* HEADER */}
      <div className="editor-table-header">
        <div>
          <h3>Content Records</h3>
          <p>Manage all academic content added to your branches.</p>
        </div>

        <div className="editor-table-count">
          {filteredContents.length} Records
        </div>
      </div>

      {/* SEARCH */}
      <div className="editor-table-toolbar">
        <div className="editor-table-search">
          <i className="ri-search-line" />

          <input
            type="text"
            placeholder="Search content by title or subject..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
          />

          {search && (
            <button
              type="button"
              onClick={() => handleSearch("")}
              aria-label="Clear search"
            >
              <i className="ri-close-line" />
            </button>
          )}
        </div>
      </div>

      {/* TABLE */}
      <div className="editor-table-scroll">
        <table className="editor-table">
          <thead>
            <tr>
              <th className="editor-table-number">#</th>
              <th>Title</th>
              <th>Subject</th>
              <th>Content Preview</th>
              <th className="editor-table-actions-heading">Actions</th>
            </tr>
          </thead>

          <tbody>
            {paginatedContents.length > 0 ? (
              paginatedContents.map((item, index) => (
                <tr key={item.id || `${item.subjectId}-${index}`}>
                  <td className="editor-table-number">
                    {(currentPage - 1) * ITEMS_PER_PAGE + index + 1}
                  </td>

                  <td>
                    <div className="editor-table-title">
                      <span className="editor-table-title-icon">
                        <i className="ri-file-text-line" />
                      </span>

                      <span>{item.title}</span>
                    </div>
                  </td>

                  <td>
                    <span className="editor-subject-badge">
                      {getSubjectName(item.subjectId)}
                    </span>
                  </td>

                  <td>
                    <p className="editor-content-preview">
                      {item.content}
                    </p>
                  </td>

                  <td>
                    <div className="editor-table-actions">
                      <button
                        type="button"
                        className="editor-action-btn editor-action-btn--edit"
                        onClick={() => onEdit(item)}
                        title="Edit content"
                        aria-label="Edit content"
                      >
                        <i className="ri-pencil-line" />
                      </button>

                      <button
                        type="button"
                        className="editor-action-btn editor-action-btn--delete"
                        onClick={() => handleDelete(item.id)}
                        title="Delete content"
                        aria-label="Delete content"
                        disabled={!item.id}
                      >
                        <i className="ri-delete-bin-line" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5}>
                  <div className="editor-table-empty">
                    <i className="ri-file-search-line" />

                    <h4>No content found</h4>

                    <p>
                      {search
                        ? "Try another search term."
                        : "Add your first academic content to get started."}
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="editor-table-footer">
        <p>
          Showing{" "}
          <strong>
            {filteredContents.length === 0
              ? 0
              : (currentPage - 1) * ITEMS_PER_PAGE + 1}
            {"–"}
            {Math.min(
              currentPage * ITEMS_PER_PAGE,
              filteredContents.length
            )}
          </strong>{" "}
          of <strong>{filteredContents.length}</strong> records
        </p>

        <div className="editor-pagination">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() =>
              setCurrentPage((prev) => Math.max(1, prev - 1))
            }
            aria-label="Previous page"
          >
            <i className="ri-arrow-left-s-line" />
          </button>

          {Array.from({ length: totalPages }, (_, index) => index + 1)
            .filter(
              (page) =>
                page === 1 ||
                page === totalPages ||
                Math.abs(page - currentPage) <= 1
            )
            .map((page, index, pages) => (
              <span key={page} className="editor-pagination-item">
                {index > 0 && pages[index - 1] !== page - 1 && (
                  <span className="editor-pagination-dots">...</span>
                )}

                <button
                  type="button"
                  className={
                    currentPage === page ? "active" : ""
                  }
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              </span>
            ))}

          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() =>
              setCurrentPage((prev) =>
                Math.min(totalPages, prev + 1)
              )
            }
            aria-label="Next page"
          >
            <i className="ri-arrow-right-s-line" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditorTable;
