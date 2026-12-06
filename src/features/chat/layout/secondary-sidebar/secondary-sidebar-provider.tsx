"use client";

import {
  createContext,
  useContext,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";

import { SECONDARY_SIDEBAR_OPEN_WIDTH } from "./secondary-sidebar-primitive";

type SecondarySidebarContextValue = {
  open: boolean;
  setWidth: Dispatch<SetStateAction<number>>;
  width: number;
};

const SecondarySidebarContext =
  createContext<SecondarySidebarContextValue | null>(null);

export function SecondarySidebarProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [width, setWidth] = useState(SECONDARY_SIDEBAR_OPEN_WIDTH);

  return (
    <SecondarySidebarContext.Provider
      value={{
        open: width > 0,
        setWidth,
        width,
      }}
    >
      {children}
    </SecondarySidebarContext.Provider>
  );
}

export function useSecondarySidebarContext() {
  const context = useContext(SecondarySidebarContext);

  if (!context) {
    throw new Error(
      "useSecondarySidebarContext 必须在二级侧栏 Provider 内使用。",
    );
  }

  return context;
}
