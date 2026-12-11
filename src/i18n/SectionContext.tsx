import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

export const SECTIONS = ["home", "about", "skills", "projects", "contact"] as const;
export type SectionId = (typeof SECTIONS)[number];

type SectionContextValue = {
  section: SectionId;
  go: (id: SectionId) => void;
};

const SectionContext = createContext<SectionContextValue | null>(null);

export function SectionProvider({ children }: { children: ReactNode }) {
  const [section, setSection] = useState<SectionId>("home");
  const go = useCallback((id: SectionId) => setSection(id), []);
  const value = useMemo(() => ({ section, go }), [section, go]);
  return <SectionContext.Provider value={value}>{children}</SectionContext.Provider>;
}

export function useSection() {
  const ctx = useContext(SectionContext);
  if (!ctx) throw new Error("useSection must be used within SectionProvider");
  return ctx;
}
