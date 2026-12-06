"use client";

import { useMemo, useState } from "react";

import UserHeader from "../components/UserHeader";
import UserSidebar from "../components/UserSidebar";

import ProjectHeader from "./components/ProjectHeader";
import ProjectKPI from "./components/ProjectKPI";
import ProjectToolbar, { type ProjectFilter, type ProjectSort, type ProjectView,} from "./components/ProjectToolbar";

import ProjectFileList, { type ProjectItem,} from "./components/ProjectFileList";
import CreateProjectDialog, { type CreateProjectData,} from "./components/CreateProjectDialog";
import "./projects.scss";

const initialProjectItems: ProjectItem[] = [
  {
    id: "1",
    name: "Simulation Models",
    type: "folder",
    itemCount: 4,
    modified: "Today, 11:24 AM",
    owner: "Me",
  },
  {
    id: "2",
    name: "Laboratory Experiments",
    type: "folder",
    itemCount: 6,
    modified: "Today, 10:02 AM",
    owner: "Me",
  },
  {
    id: "3",
    name: "Mini Projects",
    type: "folder",
    itemCount: 3,
    modified: "Yesterday, 5:40 PM",
    owner: "Me",
  },
  {
    id: "4",
    name: "Research & Reports",
    type: "folder",
    itemCount: 5,
    modified: "Nov 29, 2026",
    owner: "Me",
  },
  {
    id: "5",
    name: "Newton_Laws_Analysis.pdf",
    type: "pdf",
    size: "2.8 MB",
    modified: "Nov 28, 2026",
    owner: "Me",
  },
  {
    id: "6",
    name: "Experiment_Results.xlsx",
    type: "xlsx",
    size: "1.4 MB",
    modified: "Nov 27, 2026",
    owner: "Me",
  },
  {
    id: "7",
    name: "Project_Report.docx",
    type: "docx",
    size: "3.6 MB",
    modified: "Nov 26, 2026",
    owner: "Me",
  },
];

export default function ProjectsPage() {
  const [items, setItems] = useState<ProjectItem[]>(initialProjectItems);

  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] =
    useState<ProjectFilter>("all");

  const [viewMode, setViewMode] = useState<ProjectView>("list");
  const [sortBy, setSortBy] = useState<ProjectSort>("modified");

  const [showCreateDialog, setShowCreateDialog] = useState(false);

  const filteredItems = useMemo(() => {
    let result = [...items];

    // Search by item name.
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();

      result = result.filter((item) =>
        item.name.toLowerCase().includes(query)
      );
    }

    // Filter folders and files.
    if (activeFilter === "projects") {
      result = result.filter((item) => item.type === "folder");
    } else if (activeFilter === "files") {
      result = result.filter((item) => item.type !== "folder");
    }

    // Sort results.
    if (sortBy === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sortBy === "size") {
      const getSizeInBytes = (size?: string) => {
        if (!size) return 0;

        const match = size.match(/^([\d.]+)\s*(KB|MB|GB|B)?$/i);

        if (!match) return 0;

        const value = Number(match[1]);
        const unit = (match[2] || "B").toUpperCase();

        const multipliers: Record<string, number> = {
          B: 1,
          KB: 1024,
          MB: 1024 ** 2,
          GB: 1024 ** 3,
        };

        return value * (multipliers[unit] || 1);
      };

      result.sort(
        (a, b) => getSizeInBytes(b.size) - getSizeInBytes(a.size)
      );
    }

    // "modified" keeps the newest-first order of the source data.
    return result;
  }, [items, searchQuery, activeFilter, sortBy]);

  const handleCreateProject = (data: CreateProjectData) => {
    const newProject: ProjectItem = {
      id: `project-${Date.now()}`,
      name: data.name,
      type: "folder",
      itemCount: 0,
      modified: "Just now",
      owner: "Me",
    };

    setItems((previous) => [newProject, ...previous]);
    setShowCreateDialog(false);
  };

  const handleUploadFiles = (files: File[]) => {
    const uploadedItems: ProjectItem[] = files.map((file) => {
      const extension = file.name.split(".").pop()?.toLowerCase();

      let type: ProjectItem["type"] = "docx";

      if (extension === "pdf") type = "pdf";
      else if (["xls", "xlsx", "csv"].includes(extension || "")) {
        type = "xlsx";
      } else if (["py", "js", "ts", "tsx"].includes(extension || "")) {
        type = "py";
      }

      const sizeInMB = file.size / (1024 * 1024);

      const size =
        sizeInMB >= 1
          ? `${sizeInMB.toFixed(1)} MB`
          : `${Math.max(1, Math.round(file.size / 1024))} KB`;

      return {
        id: `file-${Date.now()}-${Math.random()}`,
        name: file.name,
        type,
        size,
        modified: "Just now",
        owner: "Me",
      };
    });

    setItems((previous) => [...uploadedItems, ...previous]);
  };

  const handleOpenItem = (item: ProjectItem) => {
    if (item.type === "folder") {
      // Folder navigation will be connected when folder routes are implemented.
      console.log("Open project folder:", item.name);
    } else {
      // File preview/download will be connected through the backend.
      console.log("Open project file:", item.name);
    }
  };

  return (
    <div className="projects-page">
      <UserHeader />

      <div className="projects-page__layout">
        <UserSidebar />

        <main className="projects-page__main">
          <div className="projects-page__content">
            <ProjectHeader
              onCreateProject={() => setShowCreateDialog(true)}
              onUploadFiles={handleUploadFiles}
            />

            <ProjectKPI />

            <ProjectToolbar
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              activeFilter={activeFilter}
              setActiveFilter={setActiveFilter}
              viewMode={viewMode}
              setViewMode={setViewMode}
              sortBy={sortBy}
              setSortBy={setSortBy}
            />

            <ProjectFileList
              items={filteredItems}
              viewMode={viewMode}
              onOpenItem={handleOpenItem}
            />

            <footer className="projects-page__footer">
              <p>© 2026 SimuNexa. All rights reserved.</p>
              <span>Learn. Experiment. Engineer.</span>
            </footer>
          </div>
        </main>
      </div>

      <CreateProjectDialog
        isOpen={showCreateDialog}
        onClose={() => setShowCreateDialog(false)}
        onCreate={handleCreateProject}
      />
    </div>
  );
}