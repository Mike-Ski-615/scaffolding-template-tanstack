"use client";

import { createParts } from "@ui-sdk/react/primitive";

import { secondarySidebarLayout } from "./secondary-sidebar-primitive";

const { Divider: SecondarySidebarDivider, Root: SecondarySidebarLayout } =
  createParts(secondarySidebarLayout, {
    divider: "div",
    root: "div",
  });

export { SecondarySidebarDivider, SecondarySidebarLayout };
