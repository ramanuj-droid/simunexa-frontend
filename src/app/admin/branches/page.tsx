
"use client";

import { useMemo, useState } from "react";
import "./branch.scss";

import EditorDialog, { EditorContent, EditorSubject,} from "./components/EditorDialog";

import EditorTable from "./components/EditorTable";

import { INITIAL_BRANCHES } from "../settings/constants/branch";
import { INITIAL_SUBJECTS } from "../settings/constants/subject";

import { Branch } from "../settings/constants/branch";
import { Subject } from "../settings/constants/subject";

const BranchesPage = () => {
  // ================= BRANCHES =================

  const [branches] = useState<Branch[]>(INITIAL_BRANCHES);

  const [selectedBranchId, setSelectedBranchId] = useState(
    INITIAL_BRANCHES[0]?.id || ""
  );

  // ================= SUBJECTS =================

  const [allSubjects] = useState<Subject[]>(INITIAL_SUBJECTS);

  // ================= CONTENT =================

  const [contents, setContents] = useState<EditorContent[]>([]);

  const [isEditorOpen, setIsEditorOpen] = useState(false);

  const [selectedContent, setSelectedContent] =
    useState<EditorContent | null>(null);

  // ================= SELECTED BRANCH =================

  const selectedBranch = useMemo(
    () =>
      branches.find((branch) => branch.id === selectedBranchId),
    [branches, selectedBranchId]
  );

  // ================= BRANCH SUBJECTS =================

  const branchSubjects = useMemo(() => {
    if (!selectedBranch) return [];

    return allSubjects.filter((subject) =>
      subject.branches.includes(selectedBranch.name)
    );
  }, [allSubjects, selectedBranch]);

  // Adapt existing Subject records to EditorDialog format.
  const editorSubjects: EditorSubject[] = useMemo(
    () =>
      branchSubjects.map((subject) => ({
        id: subject.id,
        name: subject.name,
      })),
    [branchSubjects]
  );

  // ================= BRANCH CONTENT =================

  const branchContents = useMemo(
    () => contents.filter((content) => {
      const subjectExists = editorSubjects.some(
        (subject) => subject.id === content.subjectId
      );

      return subjectExists;
    }),
    [contents, editorSubjects]
  );

  // ================= CONTENT SUMMARY =================

  const totalContent = branchContents.length;

  const totalSubjects = editorSubjects.length;

  // ================= OPEN ADD DIALOG =================

  const handleAddContent = () => {
    setSelectedContent(null);
    setIsEditorOpen(true);
  };

  // ================= OPEN EDIT DIALOG =================

  const handleEditContent = (content: EditorContent) => {
    setSelectedContent(content);
    setIsEditorOpen(true);
  };

  // ================= SAVE CONTENT =================

  const handleSaveContent = (data: EditorContent) => {
    if (selectedContent?.id) {
      // UPDATE
      setContents((prev) =>
        prev.map((item) =>
          item.id === selectedContent.id
            ? {
                ...data,
                id: selectedContent.id,
              }
            : item
        )
      );
    } else {
      // CREATE
      const newContent: EditorContent = {
        ...data,
        id: crypto.randomUUID(),
      };

      setContents((prev) => [newContent, ...prev]);
    }

    setIsEditorOpen(false);
    setSelectedContent(null);
  };

  // ================= DELETE CONTENT =================

  const handleDeleteContent = (id: string) => {
    setContents((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  // ================= CHANGE BRANCH =================

  const handleBranchChange = (branchId: string) => {
    setSelectedBranchId(branchId);
  };

  return (
    <div className="branches-page">

      {/* PAGE HEADER */}

      <div className="branches-page__header">
        <div>
          <div className="branches-page__title">
            <span className="branches-page__title-icon">
              <i className="ri-stack-line" />
            </span>

            <h1>Branches</h1>
          </div>

          <p>
            Add and manage academic content for your engineering branches.
          </p>
        </div>

        <button
          type="button"
          className="branches-add-btn"
          onClick={handleAddContent}
          disabled={!selectedBranch || editorSubjects.length === 0}
        >
          <i className="ri-add-line" />
          Add Content
        </button>
      </div>

      {/* BRANCH SELECTOR */}

      <div className="branches-selector-card">
        <div className="branches-selector-card__label">
          <i className="ri-building-line" />
          <span>Select Branch</span>
        </div>

        <div className="branches-selector-card__control">
          <select
            value={selectedBranchId}
            onChange={(e) => handleBranchChange(e.target.value)}
          >
            <option value="">Select a branch</option>

            {branches
              .filter((branch) => branch.isActive)
              .map((branch) => (
                <option key={branch.id} value={branch.id}>
                  {branch.name} ({branch.code})
                </option>
              ))}
          </select>

          <i className="ri-arrow-down-s-line" />
        </div>

        {selectedBranch && (
          <div className="branches-selector-card__info">
            <span className="branches-selector-card__code">
              {selectedBranch.code}
            </span>

            <div>
              <h3>{selectedBranch.name}</h3>
              <p>
                {selectedBranch.description || "Academic branch"}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* SUMMARY CARDS */}

      <div className="branches-stats">

        <div className="branches-stat-card">
          <div className="branches-stat-card__icon orange">
            <i className="ri-file-text-line" />
          </div>

          <div>
            <h3>{totalContent}</h3>
            <p>Total Content</p>
          </div>
        </div>

        <div className="branches-stat-card">
          <div className="branches-stat-card__icon purple">
            <i className="ri-book-open-line" />
          </div>

          <div>
            <h3>{totalSubjects}</h3>
            <p>Available Subjects</p>
          </div>
        </div>

        <div className="branches-stat-card">
          <div className="branches-stat-card__icon green">
            <i className="ri-check-double-line" />
          </div>

          <div>
            <h3>{branchContents.length}</h3>
            <p>Added Records</p>
          </div>
        </div>

      </div>

      {/* CONTENT TABLE */}

      <div className="branches-content-section">

        {!selectedBranch ? (
          <div className="branches-empty">
            <i className="ri-building-line" />
            <h3>Select a Branch</h3>
            <p>Select a branch to view and manage its academic content.</p>
          </div>
        ) : editorSubjects.length === 0 ? (
          <div className="branches-empty">
            <i className="ri-book-open-line" />
            <h3>No Subjects Available</h3>
            <p>
              No subjects are currently assigned to {selectedBranch.name}.
              Add or assign subjects in Academic Settings first.
            </p>
          </div>
        ) : (
          <EditorTable
            contents={branchContents}
            subjects={editorSubjects}
            onEdit={handleEditContent}
            onDelete={handleDeleteContent}
          />
        )}

      </div>

      {/* ADD / EDIT DIALOG */}

      <EditorDialog
        isOpen={isEditorOpen}
        onClose={() => {
          setIsEditorOpen(false);
          setSelectedContent(null);
        }}
        onSubmit={handleSaveContent}
        subjects={editorSubjects}
        initialData={selectedContent}
      />

    </div>
  );
};

export default BranchesPage;
