
"use client";

import {
  Monitor,
  ZoomIn,
  PanelLeftClose,
  RotateCcw,
} from "lucide-react";

import "./DisplayAppearanceSettings.scss";

interface DisplayAppearanceSettingsProps {
  zoomPercentage: number;
  onZoomChange: (value: number) => void;
  collapseSidebar: boolean;
  onCollapseSidebarChange: (value: boolean) => void;
}

const ZOOM_OPTIONS = [50, 75, 90, 100, 110, 125, 150];

export default function DisplayAppearanceSettings({
  zoomPercentage,
  onZoomChange,
  collapseSidebar,
  onCollapseSidebarChange,
}: DisplayAppearanceSettingsProps) {
  return (
    <section className="display-appearance-settings">

      {/* Header */}
      <div className="display-appearance-settings__heading">
        <div className="display-appearance-settings__heading-icon">
          <Monitor size={22} />
        </div>

        <div>
          <h3>Display & Appearance</h3>
          <p>
            Customize your admin dashboard display preferences.
          </p>
        </div>
      </div>

      {/* Zoom Setting */}
      <div className="display-appearance-settings__card">
        <div className="display-appearance-settings__setting">
          <div className="display-appearance-settings__setting-icon">
            <ZoomIn size={21} />
          </div>

          <div className="display-appearance-settings__setting-info">
            <h4>Zoom Percentage</h4>
            <p>
              Adjust the zoom level of your admin dashboard.
            </p>
          </div>
        </div>

        <div className="display-appearance-settings__zoom">
          <div className="display-appearance-settings__zoom-value">
            <span>Dashboard Zoom</span>
            <strong>{zoomPercentage}%</strong>
          </div>

          <input
            type="range"
            min={50}
            max={150}
            step={5}
            value={zoomPercentage}
            onChange={(e) =>
              onZoomChange(Number(e.target.value))
            }
            aria-label="Dashboard zoom percentage"
            style={{
              background: `linear-gradient(to right, #f47721 ${
                ((zoomPercentage - 50) / 100) * 100
              }%, #e5e5e5 ${
                ((zoomPercentage - 50) / 100) * 100
              }%)`,
            }}
          />

          <div className="display-appearance-settings__zoom-labels">
            <span>50%</span>
            <span>100%</span>
            <span>150%</span>
          </div>

          <div className="display-appearance-settings__zoom-footer">
            <span>Default zoom: 100%</span>

            <button
              type="button"
              onClick={() => onZoomChange(100)}
            >
              <RotateCcw size={14} />
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Sidebar Setting */}
      <div className="display-appearance-settings__card">
        <div className="display-appearance-settings__setting">
          <div className="display-appearance-settings__setting-icon">
            <PanelLeftClose size={21} />
          </div>

          <div className="display-appearance-settings__setting-info">
            <h4>Collapse Sidebar</h4>
            <p>
              Minimize the sidebar to provide more workspace.
            </p>
          </div>
        </div>

        <label className="display-appearance-settings__toggle">
          <input
            type="checkbox"
            checked={collapseSidebar}
            onChange={(e) =>
              onCollapseSidebarChange(e.target.checked)
            }
          />

          <span className="display-appearance-settings__toggle-track" />
        </label>
      </div>

      {/* Save Information */}
      <div className="display-appearance-settings__note">
        Changes are controlled by the admin layout. Connect these
        preferences to your application settings to persist them.
      </div>

    </section>
  );
}
