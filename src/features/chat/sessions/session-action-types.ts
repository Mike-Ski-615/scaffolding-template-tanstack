export type SessionCollectionAction =
  | { archived: boolean; type: "archive" }
  | { type: "delete" }
  | { name: string; type: "rename" }
  | { pinned: boolean; type: "toggle-pin" }
