
"use client";

import { useState } from "react";

// ================= SETTINGS COMPONENTS =================

import SettingTab, {
  type SettingTabKey,
} from "./components/SettingTab";

import GeneralSettingTab, {
  type GeneralTabKey,
} from "./components/GeneralSettingTab";

import SubscriptionTable from "./components/SubscriptionTable";

import SubscriptionDialog, {
  type SubscriptionPlan,
} from "./components/SubscriptionDialog";

import DisplayAppearanceSettings from "./components/DisplayAppearanceSettings";

import AcademicSettingTab, {
  type AcademicTabKey,
} from "./components/AcademicSettingTab";

// ================= ACADEMIC COMPONENTS =================

import BranchTable from "./components/BranchTable";
import BranchDialog from "./components/BranchDialog";

import SubjectTable from "./components/SubjectTable";
import SubjectDialog from "./components/SubjectDialog";

import DegreeTable from "./components/DegreeTable";
import DegreeDialog from "./components/DegreeDialog";

import UnitTable from "./components/UnitTable";
import UnitDialog from "./components/UnitDialog";

// ================= CONSTANTS =================

import {
  INITIAL_SUBSCRIPTION_PLANS,
} from "./constants/subscription";

import {
  INITIAL_BRANCHES,
  type Branch,
  type BranchFormData,
} from "./constants/branch";

import {
  INITIAL_SUBJECTS,
  type Subject,
  type SubjectFormData,
} from "./constants/subject";

import {
  INITIAL_DEGREES,
  type Degree,
  type DegreeFormData,
} from "./constants/degree";

import {
  INITIAL_UNITS,
  type Unit,
  type UnitFormData,
} from "./constants/unit";

import "./settings.scss";

// ================= TYPES =================

interface SubscriptionPlanWithSubscribers extends SubscriptionPlan {
  id: string;
  subscribers: number;
}

// ================= SETTINGS PAGE =================

export default function AdminSettingsPage() {

  // ================= MAIN NAVIGATION =================

  const [activeTab, setActiveTab] =
    useState<SettingTabKey>("general");

  const [activeGeneralTab, setActiveGeneralTab] =
    useState<GeneralTabKey>("profile");

  const [activeAcademicTab, setActiveAcademicTab] =
    useState<AcademicTabKey>("branches");

  // ================= SUBSCRIPTION STATE =================

  const [plans, setPlans] = useState<
    SubscriptionPlanWithSubscribers[]
  >(INITIAL_SUBSCRIPTION_PLANS);

  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const [selectedPlan, setSelectedPlan] =
    useState<SubscriptionPlanWithSubscribers | null>(null);

  // ================= BRANCH STATE =================

  const [branches, setBranches] =
    useState<Branch[]>(INITIAL_BRANCHES);

  const [isBranchDialogOpen, setIsBranchDialogOpen] =
    useState(false);

  const [selectedBranch, setSelectedBranch] =
    useState<Branch | null>(null);

  // ================= SUBJECT STATE =================

  const [subjects, setSubjects] =
    useState<Subject[]>(INITIAL_SUBJECTS);

  const [isSubjectDialogOpen, setIsSubjectDialogOpen] =
    useState(false);

  const [selectedSubject, setSelectedSubject] =
    useState<Subject | null>(null);

  // ================= DEGREE STATE =================

  const [degrees, setDegrees] =
    useState<Degree[]>(INITIAL_DEGREES);

  const [isDegreeDialogOpen, setIsDegreeDialogOpen] =
    useState(false);

  const [selectedDegree, setSelectedDegree] =
    useState<Degree | null>(null);

  // ================= UNIT STATE =================

  const [units, setUnits] =
    useState<Unit[]>(INITIAL_UNITS);

  const [isUnitDialogOpen, setIsUnitDialogOpen] =
    useState(false);

  const [selectedUnit, setSelectedUnit] =
    useState<Unit | null>(null);

  // ================= DISPLAY STATE =================

  const [zoomPercentage, setZoomPercentage] = useState(100);

  const [collapseSidebar, setCollapseSidebar] = useState(false);

  // =====================================================
  // MAIN NAVIGATION
  // =====================================================

  const handleMainTabChange = (tab: SettingTabKey) => {
    setActiveTab(tab);

    if (tab === "general") {
      setActiveGeneralTab("profile");
    }
  };

  // =====================================================
  // SUBSCRIPTION CRUD
  // =====================================================

  const handleAddPlan = () => {
    setSelectedPlan(null);
    setIsDialogOpen(true);
  };

  const handleEditPlan = (
    plan: SubscriptionPlanWithSubscribers
  ) => {
    setSelectedPlan(plan);
    setIsDialogOpen(true);
  };

  const handleSavePlan = (data: SubscriptionPlan) => {
    if (selectedPlan) {
      setPlans((prev) =>
        prev.map((plan) =>
          plan.id === selectedPlan.id
            ? { ...plan, ...data }
            : plan
        )
      );
    } else {
      setPlans((prev) => [
        ...prev,
        {
          ...data,
          id: Date.now().toString(),
          subscribers: 0,
        },
      ]);
    }

    setIsDialogOpen(false);
    setSelectedPlan(null);
  };

  const handleDeletePlan = (
    plan: SubscriptionPlanWithSubscribers
  ) => {
    setPlans((prev) =>
      prev.filter((item) => item.id !== plan.id)
    );
  };

  // =====================================================
  // BRANCH CRUD
  // =====================================================

  const handleAddBranch = () => {
    setSelectedBranch(null);
    setIsBranchDialogOpen(true);
  };

  const handleEditBranch = (branch: Branch) => {
    setSelectedBranch(branch);
    setIsBranchDialogOpen(true);
  };

  const handleSaveBranch = (data: BranchFormData) => {
    if (selectedBranch) {
      setBranches((prev) =>
        prev.map((branch) =>
          branch.id === selectedBranch.id
            ? { ...branch, ...data }
            : branch
        )
      );
    } else {
      setBranches((prev) => [
        ...prev,
        {
          ...data,
          id: Date.now().toString(),
        },
      ]);
    }

    setIsBranchDialogOpen(false);
    setSelectedBranch(null);
  };

  const handleDeleteBranch = (id: string) => {
    setBranches((prev) =>
      prev.filter((branch) => branch.id !== id)
    );
  };

  const handleCloseBranchDialog = () => {
    setIsBranchDialogOpen(false);
    setSelectedBranch(null);
  };

  // =====================================================
  // SUBJECT CRUD
  // =====================================================

  const handleAddSubject = () => {
    setSelectedSubject(null);
    setIsSubjectDialogOpen(true);
  };

  const handleEditSubject = (subject: Subject) => {
    setSelectedSubject(subject);
    setIsSubjectDialogOpen(true);
  };

  const handleSaveSubject = (data: SubjectFormData) => {
    if (selectedSubject) {
      setSubjects((prev) =>
        prev.map((subject) =>
          subject.id === selectedSubject.id
            ? { ...subject, ...data }
            : subject
        )
      );
    } else {
      setSubjects((prev) => [
        ...prev,
        {
          ...data,
          id: Date.now().toString(),
        },
      ]);
    }

    setIsSubjectDialogOpen(false);
    setSelectedSubject(null);
  };

  const handleDeleteSubject = (id: string) => {
    setSubjects((prev) =>
      prev.filter((subject) => subject.id !== id)
    );
  };

  const handleCloseSubjectDialog = () => {
    setIsSubjectDialogOpen(false);
    setSelectedSubject(null);
  };

  // =====================================================
  // DEGREE CRUD
  // =====================================================

  const handleAddDegree = () => {
    setSelectedDegree(null);
    setIsDegreeDialogOpen(true);
  };

  const handleEditDegree = (degree: Degree) => {
    setSelectedDegree(degree);
    setIsDegreeDialogOpen(true);
  };

  const handleSaveDegree = (data: DegreeFormData) => {
    if (selectedDegree) {
      setDegrees((prev) =>
        prev.map((degree) =>
          degree.id === selectedDegree.id
            ? { ...degree, ...data }
            : degree
        )
      );
    } else {
      setDegrees((prev) => [
        ...prev,
        {
          ...data,
          id: Date.now().toString(),
        },
      ]);
    }

    setIsDegreeDialogOpen(false);
    setSelectedDegree(null);
  };

  const handleDeleteDegree = (id: string) => {
    setDegrees((prev) =>
      prev.filter((degree) => degree.id !== id)
    );
  };

  const handleCloseDegreeDialog = () => {
    setIsDegreeDialogOpen(false);
    setSelectedDegree(null);
  };

  // =====================================================
  // UNIT CRUD
  // =====================================================

  const handleAddUnit = () => {
    setSelectedUnit(null);
    setIsUnitDialogOpen(true);
  };

  const handleEditUnit = (unit: Unit) => {
    setSelectedUnit(unit);
    setIsUnitDialogOpen(true);
  };

  const handleSaveUnit = (data: UnitFormData) => {
    if (selectedUnit) {
      setUnits((prev) =>
        prev.map((unit) =>
          unit.id === selectedUnit.id
            ? { ...unit, ...data }
            : unit
        )
      );
    } else {
      setUnits((prev) => [
        ...prev,
        {
          ...data,
          id: Date.now().toString(),
        },
      ]);
    }

    setIsUnitDialogOpen(false);
    setSelectedUnit(null);
  };

  const handleDeleteUnit = (id: string) => {
    setUnits((prev) =>
      prev.filter((unit) => unit.id !== id)
    );
  };

  const handleCloseUnitDialog = () => {
    setIsUnitDialogOpen(false);
    setSelectedUnit(null);
  };

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <div className="admin-settings-page">

      {/* MAIN SETTINGS NAVIGATION */}

      <SettingTab
        activeTab={activeTab}
        onTabChange={handleMainTabChange}
      />

      <div className="admin-settings-page__content">

        {/* ============================================= */}
        {/* GENERAL SETTINGS */}
        {/* ============================================= */}

        {activeTab === "general" && (
          <div className="admin-settings-page__section">

            <GeneralSettingTab
              activeTab={activeGeneralTab}
              onTabChange={setActiveGeneralTab}
            />

            <div className="admin-settings-page__panel">

              {activeGeneralTab === "profile" && (
                <div>
                  <h3>Profile Settings</h3>
                  <p>
                    Manage platform information and administrator
                    profile details.
                  </p>
                </div>
              )}

              {activeGeneralTab === "display" && (
                <div>
                  <h3>Display Settings</h3>
                  <p>
                    Manage general display preferences.
                  </p>
                </div>
              )}

              {activeGeneralTab === "notifications" && (
                <div>
                  <h3>Notification Settings</h3>
                  <p>
                    Configure platform notification preferences.
                  </p>
                </div>
              )}

              {activeGeneralTab === "terms" && (
                <div>
                  <h3>Terms & Conditions</h3>
                  <p>
                    Manage platform terms and conditions.
                  </p>
                </div>
              )}

            </div>
          </div>
        )}

        {/* ============================================= */}
        {/* SUBSCRIPTION SETTINGS */}
        {/* ============================================= */}

        {activeTab === "subscription" && (
          <div className="admin-settings-page__section">

            <SubscriptionTable
              plans={plans}
              onAdd={handleAddPlan}
              onEdit={handleEditPlan}
              onDelete={handleDeletePlan}
            />

            <SubscriptionDialog
              isOpen={isDialogOpen}
              onClose={() => {
                setIsDialogOpen(false);
                setSelectedPlan(null);
              }}
              onSubmit={handleSavePlan}
              initialData={selectedPlan}
            />

          </div>
        )}

        {/* ============================================= */}
        {/* DISPLAY & APPEARANCE */}
        {/* ============================================= */}

        {activeTab === "display" && (
          <DisplayAppearanceSettings
            zoomPercentage={zoomPercentage}
            onZoomChange={setZoomPercentage}
            collapseSidebar={collapseSidebar}
            onCollapseSidebarChange={setCollapseSidebar}
          />
        )}

        {/* ============================================= */}
        {/* ACADEMIC SETTINGS */}
        {/* ============================================= */}

        {activeTab === "academic" && (
          <section className="settings-section">

            <AcademicSettingTab
              activeTab={activeAcademicTab}
              onTabChange={setActiveAcademicTab}
            />

            {/* BRANCHES */}

            {activeAcademicTab === "branches" && (
              <div className="admin-settings-page__section">

                <BranchTable
                  branches={branches}
                  onAdd={handleAddBranch}
                  onEdit={handleEditBranch}
                  onDelete={handleDeleteBranch}
                />

                <BranchDialog
                  isOpen={isBranchDialogOpen}
                  onClose={handleCloseBranchDialog}
                  onSubmit={handleSaveBranch}
                  initialData={selectedBranch}
                />

              </div>
            )}

            {/* SUBJECTS */}

            {activeAcademicTab === "subjects" && (
              <div className="admin-settings-page__section">

                <SubjectTable
                  subjects={subjects}
                  onAdd={handleAddSubject}
                  onEdit={handleEditSubject}
                  onDelete={handleDeleteSubject}
                />

                <SubjectDialog
                  isOpen={isSubjectDialogOpen}
                  onClose={handleCloseSubjectDialog}
                  onSubmit={handleSaveSubject}
                  initialData={selectedSubject}
                  branches={branches}
                />

              </div>
            )}

            {/* DEGREES */}

            {activeAcademicTab === "degrees" && (
              <div className="admin-settings-page__section">

                <DegreeTable
                  degrees={degrees}
                  onAdd={handleAddDegree}
                  onEdit={handleEditDegree}
                  onDelete={handleDeleteDegree}
                />

                <DegreeDialog
                  isOpen={isDegreeDialogOpen}
                  onClose={handleCloseDegreeDialog}
                  onSubmit={handleSaveDegree}
                  initialData={selectedDegree}
                />

              </div>
            )}

            {/* UNITS & MEASUREMENTS */}

            {activeAcademicTab === "units" && (
              <div className="admin-settings-page__section">

                <UnitTable
                  units={units}
                  onAdd={handleAddUnit}
                  onEdit={handleEditUnit}
                  onDelete={handleDeleteUnit}
                />

                <UnitDialog
                  isOpen={isUnitDialogOpen}
                  onClose={handleCloseUnitDialog}
                  onSubmit={handleSaveUnit}
                  initialData={selectedUnit}
                />

              </div>
            )}

          </section>
        )}

        {/* ============================================= */}
        {/* SIMULATION SETTINGS */}
        {/* ============================================= */}

        {activeTab === "simulation" && (
          <div className="admin-settings-page__placeholder">
            <h3>Simulation Settings</h3>
            <p>
              Manage simulation and experiment configurations.
            </p>
          </div>
        )}

        {/* ============================================= */}
        {/* SYSTEM SETTINGS */}
        {/* ============================================= */}

        {activeTab === "system" && (
          <div className="admin-settings-page__placeholder">
            <h3>System Settings</h3>
            <p>
              Manage system-level configuration.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}