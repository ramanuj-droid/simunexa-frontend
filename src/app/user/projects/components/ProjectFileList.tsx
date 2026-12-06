
"use client";

import { useState } from "react";
import {
  Folder,
  FileText,
  FileSpreadsheet,
  FileCode2,
  File,
  MoreVertical,
  FolderOpen,
  Download,
  Share2,
  Pencil,
  Trash2,
  ExternalLink,
} from "lucide-react";

import "./ProjectFileList.scss";

export type ProjectItemType = "folder" | "pdf" | "xlsx" | "docx" | "py";

export interface ProjectItem {
  id: string;
  name: string;
  type: ProjectItemType;
  itemCount?: number;
  size?: string;
  modified: string;
  owner: string;
}

interface ProjectFileListProps {
  items: ProjectItem[];
  viewMode: "grid" | "list";
  onOpenItem?: (item: ProjectItem) => void;
  onMenuAction?: (
    action: "open" | "share" | "download" | "rename" | "delete",
    item: ProjectItem
  ) => void;
}

const getFileDetails = (type: ProjectItemType) => {
  switch (type) {
    case "folder":
      return {
        icon: Folder,
        label: "Project",
        className: "folder",
      };

    case "pdf":
      return {
        icon: FileText,
        label: "File (PDF)",
        className: "pdf",
      };

    case "xlsx":
      return {
        icon: FileSpreadsheet,
        label: "File (XLSX)",
        className: "xlsx",
      };

    case "docx":
      return {
        icon: FileText,
        label: "File (DOCX)",
        className: "docx",
      };

    case "py":
      return {
        icon: FileCode2,
        label: "File (PY)",
        className: "py",
      };

    default:
      return {
        icon: File,
        label: "File",
        className: "file",
      };
  }
};

const menuActions = [
  { label: "Open", action: "open", icon: ExternalLink },
  { label: "Share", action: "share", icon: Share2 },
  { label: "Download", action: "download", icon: Download },
  { label: "Rename", action: "rename", icon: Pencil },
  { label: "Delete", action: "delete", icon: Trash2 },
] as const;

export default function ProjectFileList({
  items,
  viewMode,
  onOpenItem,
  onMenuAction,
}: ProjectFileListProps) {
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const allSelected =
    items.length > 0 && items.every((item) => selectedItems.includes(item.id));

  const toggleItem = (id: string) => {
    setSelectedItems((previous) =>
      previous.includes(id)
        ? previous.filter((itemId) => itemId !== id)
        : [...previous, id]
    );
  };

  const toggleAll = () => {
    if (allSelected) {
      setSelectedItems([]);
    } else {
      setSelectedItems(items.map((item) => item.id));
    }
  };

  const handleAction = (
    action: (typeof menuActions)[number]["action"],
    item: ProjectItem
  ) => {
    setActiveMenu(null);

    if (onMenuAction) {
      onMenuAction(action, item);
      return;
    }

    if (action === "open") {
      onOpenItem?.(item);
    }
  };

  const renderMenu = (item: ProjectItem) => (
    <div className="project-file-list__menu-wrapper">
      <button
        type="button"
        className="project-file-list__menu-trigger"
        aria-label={`Actions for ${item.name}`}
        aria-expanded={activeMenu === item.id}
        onClick={(event) => {
          event.stopPropagation();
          setActiveMenu((previous) =>
            previous === item.id ? null : item.id
          );
        }}
      >
        <MoreVertical size={19} />
      </button>

      {activeMenu === item.id && (
        <div
          className="project-file-list__menu"
          onClick={(event) => event.stopPropagation()}
        >
          {menuActions.map((menuItem) => {
            const Icon = menuItem.icon;

            return (
              <button
                type="button"
                key={menuItem.action}
                className={
                  menuItem.action === "delete"
                    ? "project-file-list__menu-item danger"
                    : "project-file-list__menu-item"
                }
                onClick={() => handleAction(menuItem.action, item)}
              >
                <Icon size={15} />
                {menuItem.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );

  const renderItemIcon = (item: ProjectItem) => {
    const details = getFileDetails(item.type);
    const Icon = details.icon;

    return (
      <div
        className={`project-file-list__file-icon ${details.className}`}
      >
        <Icon size={24} strokeWidth={1.8} />
      </div>
    );
  };

  if (items.length === 0) {
    return (
      <div className="project-file-list__empty">
        <FolderOpen size={42} />
        <h3>No items found</h3>
        <p>Try changing your search or filter.</p>
      </div>
    );
  }

  return (
    <section
      className={`project-file-list ${
        viewMode === "grid"
          ? "project-file-list--grid"
          : "project-file-list--list"
      }`}
    >
      {viewMode === "list" ? (
        <div className="project-file-list__table-wrapper">
          <table className="project-file-list__table">
            <thead>
              <tr>
                <th className="project-file-list__checkbox-cell">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={toggleAll}
                    aria-label="Select all items"
                  />
                </th>
                <th>Name</th>
                <th>Type</th>
                <th>Size</th>
                <th>Modified</th>
                <th>Owner</th>
                <th className="project-file-list__actions-cell"></th>
              </tr>
            </thead>

            <tbody>
              {items.map((item) => {
                const details = getFileDetails(item.type);

                return (
                  <tr
                    key={item.id}
                    className={
                      selectedItems.includes(item.id) ? "selected" : ""
                    }
                    onDoubleClick={() => onOpenItem?.(item)}
                  >
                    <td className="project-file-list__checkbox-cell">
                      <input
                        type="checkbox"
                        checked={selectedItems.includes(item.id)}
                        onChange={() => toggleItem(item.id)}
                        aria-label={`Select ${item.name}`}
                      />
                    </td>

                    <td>
                      <button
                        type="button"
                        className="project-file-list__name"
                        onClick={() => onOpenItem?.(item)}
                      >
                        {renderItemIcon(item)}

                        <span>
                          <strong>{item.name}</strong>
                          {item.type === "folder" && (
                            <small>
                              {item.itemCount ?? 0} items
                            </small>
                          )}
                        </span>
                      </button>
                    </td>

                    <td>
                      <span
                        className={`project-file-list__type ${details.className}`}
                      >
                        {details.label}
                      </span>
                    </td>

                    <td>{item.size || "—"}</td>
                    <td>{item.modified}</td>
                    <td>{item.owner}</td>

                    <td className="project-file-list__actions-cell">
                      {renderMenu(item)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="project-file-list__grid">
          {items.map((item) => {
            const details = getFileDetails(item.type);

            return (
              <article
                className={`project-file-list__grid-card ${
                  selectedItems.includes(item.id) ? "selected" : ""
                }`}
                key={item.id}
              >
                <div className="project-file-list__grid-top">
                  <input
                    type="checkbox"
                    checked={selectedItems.includes(item.id)}
                    onChange={() => toggleItem(item.id)}
                    aria-label={`Select ${item.name}`}
                  />

                  {renderMenu(item)}
                </div>

                <button
                  type="button"
                  className="project-file-list__grid-content"
                  onClick={() => onOpenItem?.(item)}
                >
                  {renderItemIcon(item)}

                  <strong>{item.name}</strong>

                  {item.type === "folder" && (
                    <small>{item.itemCount ?? 0} items</small>
                  )}
                </button>

                <div className="project-file-list__grid-footer">
                  <span
                    className={`project-file-list__type ${details.className}`}
                  >
                    {details.label}
                  </span>
                  <span>{item.size || "—"}</span>
                </div>

                <p className="project-file-list__grid-modified">
                  {item.modified} · {item.owner}
                </p>
              </article>
            );
          })}
        </div>
      )}

      {selectedItems.length > 0 && (
        <div className="project-file-list__selection">
          <span>
            {selectedItems.length} item
            {selectedItems.length > 1 ? "s" : ""} selected
          </span>

          <button
            type="button"
            onClick={() => setSelectedItems([])}
          >
            Clear selection
          </button>
        </div>
      )}
    </section>
  );
}
