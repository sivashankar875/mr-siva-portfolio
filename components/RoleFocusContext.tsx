"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { portfolioData, type RoleFocus, type RoleFocusProfile } from "@/data/portfolio";

interface RoleFocusContextValue {
  activeRole: RoleFocus;
  setActiveRole: (role: RoleFocus) => void;
  activeProfile: RoleFocusProfile;
}

const RoleFocusContext = createContext<RoleFocusContextValue | null>(null);

// Shared client state for the "Tailor Portfolio For" interview role switcher
export function RoleFocusProvider({ children }: { children: ReactNode }) {
  const [activeRole, setActiveRole] = useState<RoleFocus>("All Roles");

  const activeProfile = useMemo<RoleFocusProfile>(() => {
    const profiles: RoleFocusProfile[] = portfolioData.roleFocusProfiles;
    return (
      profiles.find((p) => p.role === activeRole) ?? profiles[0]
    );
  }, [activeRole]);

  return (
    <RoleFocusContext.Provider
      value={{ activeRole, setActiveRole, activeProfile }}
    >
      {children}
    </RoleFocusContext.Provider>
  );
}

export function useRoleFocus() {
  const ctx = useContext(RoleFocusContext);
  if (!ctx) {
    throw new Error("useRoleFocus must be used within a RoleFocusProvider");
  }
  return ctx;
}
