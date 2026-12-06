
import { settingsSections } from "#/features/settings/navigation/settings-sections";
import type { SettingsSectionName } from "#/features/settings/navigation/settings-section-types";

import { Button } from "@ui-sdk/react/button";

import styles from "./settings-sidebar.module.css";
import SettingsSidebarProfile from "./settings-sidebar-profile";

type SettingsSidebarProps = {
  activeSection: SettingsSectionName;
  onNavigate: (section: SettingsSectionName) => void;
};

export default function SettingsSidebar({
  activeSection,
  onNavigate,
}: SettingsSidebarProps) {
  return (
    <aside className="hidden h-full w-56 shrink-0 border-r bg-muted/30 md:flex md:flex-col">
      <SettingsSidebarProfile />
      <nav className="min-h-0 flex-1 overflow-y-auto p-2">
        <ul className="flex flex-col gap-1">
          {settingsSections.map((item) => {
            const Icon = item.icon;
            const active = item.name === activeSection;

            return (
              <li key={item.name}>
                <Button
                  type="button"
                  className={styles.navButton}
                  aria-current={active ? "page" : undefined}
                  data-selected={active ? "" : undefined}
                  data-size="sm"
                  data-variant="ghost"
                  onClick={() => onNavigate(item.name)}
                >
                  <Icon />
                  <span className="truncate">{item.name}</span>
                </Button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
