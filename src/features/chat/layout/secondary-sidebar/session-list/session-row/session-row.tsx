import type { SessionCollectionAction } from "#/features/chat/sessions/session-action-types";
import type { ChatSession } from "#/features/chat/sessions/session-types";

import { SessionSwipeContent, SessionSwipeRow } from "../session-swipe-parts";
import DeleteSessionDialog from "./delete-session-dialog";
import RenameSessionDialog from "./rename-session-dialog";
import SessionRowActions from "./session-row-actions";
import SessionContent from "./session-row-content";

type SessionRowProps = {
  pending: boolean;
  onSessionAction: (
    id: string,
    action: SessionCollectionAction,
  ) => Promise<boolean>;
  session: ChatSession;
};

export default function SessionRow({
  pending,
  onSessionAction,
  session,
}: SessionRowProps) {
  const startActionsId = `${session.id}-start-actions`;
  const endActionsId = `${session.id}-end-actions`;

  const handleAction = (
    action: SessionCollectionAction,
    close: () => boolean,
    openRename: () => void,
    openDelete: () => void,
  ) => {
    if (action.type === "rename") {
      openRename();
      close();
      return;
    }

    if (action.type === "delete") {
      openDelete();
      close();
      return;
    }

    void onSessionAction(session.id, action);
    close();
  };

  const handleMenuAction = (
    value: string,
    close: () => boolean,
    openRename: () => void,
    openDelete: () => void,
  ) => {
    switch (value) {
      case "rename":
        handleAction(
          { type: "rename", name: "" },
          close,
          openRename,
          openDelete,
        );
        return;
      case "archive":
        handleAction(
          { archived: !session.archived, type: "archive" },
          close,
          openRename,
          openDelete,
        );
        return;
      case "pin":
        handleAction(
          { pinned: !session.pinned, type: "toggle-pin" },
          close,
          openRename,
          openDelete,
        );
        return;
      case "delete":
        handleAction({ type: "delete" }, close, openRename, openDelete);
    }
  };

  return (
    <SessionSwipeRow
      value={session.id}
      className={`relative h-19 w-full overflow-clip bg-sidebar rounded-2xl`}
    >
      {({
        activate,
        close,
        closeDelete,
        closeRename,
        deleteOpen,
        openDelete,
        openRename,
        openSide,
        renameOpen,
      }) => (
        <>
          <SessionSwipeContent
            value={session.id}
            className="relative z-10 flex w-full items-center justify-center bg-sidebar transition-transform duration-300 ease-out data-swiping:transition-none motion-reduce:transition-none"
          >
            <SessionContent
              active={openSide !== null}
              controlsId={openSide === "end" ? endActionsId : startActionsId}
              pending={pending}
              onClick={(event) => {
                if (!activate()) {
                  event.preventDefault()
                }
              }}
              onMenuAction={(value) =>
                handleMenuAction(value, close, openRename, openDelete)
              }
              onMenuOpen={close}
              session={session}
            />
          </SessionSwipeContent>

          <SessionRowActions
            endActionsId={endActionsId}
            onAction={(action) =>
              handleAction(action, close, openRename, openDelete)
            }
            pending={pending}
            session={session}
            startActionsId={startActionsId}
          />

          <RenameSessionDialog
            open={renameOpen}
            onOpenChange={(open) => (open ? openRename() : closeRename())}
            onRename={(name) =>
              onSessionAction(session.id, { type: "rename", name })
            }
            pending={pending}
            session={session}
          />
          <DeleteSessionDialog
            name={session.title}
            onConfirm={() => onSessionAction(session.id, { type: "delete" })}
            onOpenChange={(open) => (open ? openDelete() : closeDelete())}
            open={deleteOpen}
            pending={pending}
          />
        </>
      )}
    </SessionSwipeRow>
  );
}
