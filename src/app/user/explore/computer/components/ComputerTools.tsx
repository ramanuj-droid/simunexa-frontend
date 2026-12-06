
"use client";

import Link from "next/link";
import {
  Code2,
  Binary,
  Database,
  Network,
  Cpu,
  Braces,
  Calculator,
  GitBranch,
  ShieldCheck,
  HardDrive,
  Clock,
  ArrowLeftRight,
  ArrowUpRight,
  Settings,
} from "lucide-react";

import "./ComputerTools.scss";

const tools = [
  {
    title: "Code Complexity Analyzer",
    description: "Understand time and space complexity of algorithms.",
    icon: Clock,
    color: "blue",
    slug: "code-complexity-analyzer",
  },
  {
    title: "Binary Converter",
    description: "Convert binary, decimal, octal, and hexadecimal values.",
    icon: Binary,
    color: "purple",
    slug: "binary-converter",
  },
  {
    title: "SQL Query Builder",
    description: "Build and practice common SQL queries.",
    icon: Database,
    color: "orange",
    slug: "sql-query-builder",
  },
  {
    title: "IP Address Calculator",
    description: "Calculate network addresses and subnet information.",
    icon: Network,
    color: "green",
    slug: "ip-address-calculator",
  },
  {
    title: "CPU Scheduling Calculator",
    description: "Calculate waiting time and turnaround time.",
    icon: Cpu,
    color: "cyan",
    slug: "cpu-scheduling-calculator",
  },
  {
    title: "Code Formatter",
    description: "Format and organize programming code.",
    icon: Braces,
    color: "pink",
    slug: "code-formatter",
  },
  {
    title: "Algorithm Calculator",
    description: "Practice common algorithm calculations and operations.",
    icon: Calculator,
    color: "indigo",
    slug: "algorithm-calculator",
  },
  {
    title: "Graph Algorithm Tool",
    description: "Explore graph traversal and shortest path concepts.",
    icon: GitBranch,
    color: "yellow",
    slug: "graph-algorithm-tool",
  },
  {
    title: "Hash Generator",
    description: "Generate common cryptographic hash values.",
    icon: ShieldCheck,
    color: "green",
    slug: "hash-generator",
  },
  {
    title: "Storage Unit Converter",
    description: "Convert bytes, KB, MB, GB, and other storage units.",
    icon: HardDrive,
    color: "blue",
    slug: "storage-unit-converter",
  },
  {
    title: "Number System Calculator",
    description: "Perform calculations across different number systems.",
    icon: Binary,
    color: "orange",
    slug: "number-system-calculator",
  },
  {
    title: "JSON Converter",
    description: "Format, validate, and inspect JSON data.",
    icon: ArrowLeftRight,
    color: "purple",
    slug: "json-converter",
  },
];

export default function ComputerTools() {
  return (
    <section className="computer-tools">
      <div className="computer-tools__header">
        <div className="computer-tools__heading">
          <div className="computer-tools__heading-icon">
            <Settings size={21} />
          </div>

          <div>
            <h2>Engineering Tools</h2>
            <p>
              Useful programming and computer science utilities.
            </p>
          </div>
        </div>

        <Link
          href="/user/explore/computer/tools"
          className="computer-tools__view-all"
        >
          View All Tools
          <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="computer-tools__grid">
        {tools.map((tool) => {
          const Icon = tool.icon;

          return (
            <Link
              href={`/user/explore/computer/tools/${tool.slug}`}
              className="computer-tools__card"
              key={tool.slug}
            >
              <div className={`computer-tools__card-icon ${tool.color}`}>
                <Icon size={23} strokeWidth={1.8} />
              </div>

              <div className="computer-tools__card-content">
                <h3>{tool.title}</h3>
                <p>{tool.description}</p>
              </div>

              <ArrowUpRight
                className="computer-tools__card-arrow"
                size={17}
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
