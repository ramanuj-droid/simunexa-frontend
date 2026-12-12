
"use client";

import type { ReactNode } from "react";
import Link from "next/link";

import {
  ArrowLeft,
  RotateCcw,
  Calculator,
  Activity,
  Cpu,
  CircuitBoard,
  Radio,
} from "lucide-react";

import "./ToolWorkspace.scss";

export type WorkspaceType =
  | "calculator"
  | "visualizer"
  | "simulator";

interface ToolWorkspaceProps {
  title: string;
  description: string;
  category: string;
  type: WorkspaceType;
  children: ReactNode;
  onReset?: () => void;
}

const workspaceIcons = {
  calculator: Calculator,
  visualizer: Activity,
  simulator: Cpu,
};

export default function ToolWorkspace({
  title,
  description,
  category,
  type,
  children,
  onReset,
}: ToolWorkspaceProps) {
  const Icon = workspaceIcons[type];

  return (
    <div className="tool-workspace">
      {/* Top Navigation */}
      <div className="tool-workspace__topbar">
        <Link
          href="/user/explore/electronics/tools"
          className="tool-workspace__back"
        >
          <ArrowLeft size={17} />
          <span>All Electronics Tools</span>
        </Link>

        <span className="tool-workspace__category">
          <CircuitBoard size={14} />
          {category}
        </span>
      </div>

      {/* Workspace Header */}
      <header className="tool-workspace__header">
        <div className="tool-workspace__heading">
          <div className="tool-workspace__icon">
            <Icon size={25} />
          </div>

          <div>
            <span className="tool-workspace__eyebrow">
              SIMUNEXA ELECTRONICS WORKSPACE
            </span>

            <h1>{title}</h1>

            <p>{description}</p>
          </div>
        </div>

        <div className="tool-workspace__header-actions">
          <span
            className={`tool-workspace__type tool-workspace__type--${type}`}
          >
            {type}
          </span>

          {onReset && (
            <button
              type="button"
              className="tool-workspace__reset"
              onClick={onReset}
            >
              <RotateCcw size={15} />
              Reset
            </button>
          )}
        </div>
      </header>

      {/* Tool Interface */}
      <main className="tool-workspace__content">
        {children}
      </main>
    </div>
  );
}
