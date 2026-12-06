"use client";

import { createParts } from "@ui-sdk/react/primitive";

import { sessionSwipe } from "./session-swipe-actions";

const {
  Actions: SessionSwipeActions,
  Content: SessionSwipeContent,
  Root: SessionSwipeList,
  Row: SessionSwipeRow,
} = createParts(sessionSwipe, {
  actions: "div",
  content: "div",
  root: "ul",
  row: "li",
});

export {
  SessionSwipeActions,
  SessionSwipeContent,
  SessionSwipeList,
  SessionSwipeRow,
};
