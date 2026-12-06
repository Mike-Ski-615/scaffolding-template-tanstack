import {
  createRovingFocus,
  createSwipeActions,
  css,
  definePrimitive,
  live,
  type SwipeDraft,
  type SwipeOpen,
  type SwipeSide,
} from "@ui-sdk/core";

type SessionSwipeOptions = {
  onOpenSession?: (id: string) => void;
};

type SessionSwipeState = {
  delete: string | null;
  focused: string | null;
  open: SwipeOpen | null;
  press: { key: string; open: boolean } | null;
  rename: string | null;
  swiping: SwipeDraft | null;
};

type SessionSwipeRowState = {
  activate: () => boolean;
  close: () => boolean;
  closeDelete: () => void;
  closeRename: () => void;
  deleteOpen: boolean;
  openDelete: () => void;
  openRename: () => void;
  openSession: () => void;
  openSide: SwipeSide | null;
  renameOpen: boolean;
  show: (side: SwipeSide) => boolean;
};

const sessionSwipe = definePrimitive({
  name: "session-swipe",
  options: { onOpenSession: "callback" },
  state: (_options: SessionSwipeOptions): SessionSwipeState => ({
    delete: null,
    focused: null,
    open: null,
    press: null,
    rename: null,
    swiping: null,
  }),
  live: ["swiping"],
  api: (context) => {
    let clearPress: ReturnType<typeof setTimeout> | undefined;
    const roving = createRovingFocus(context, {
      slot: "row",
      key: "focused",
      orientation: () => "vertical",
    });
    const swipe = createSwipeActions(context, {
      key: "open",
      draft: "swiping",
    });

    context.onDestroy(() => clearTimeout(clearPress));

    const activateRow = (key: string) => {
      const { open, press } = context.store.get();
      const wasOpen = press?.key === key ? press.open : false;
      const isOpen = open?.key === key;

      clearTimeout(clearPress);
      context.store.set({ press: null });

      if (wasOpen || isOpen) {
        swipe.close();
        return false;
      }

      return true;
    };

    return {
      activateRow,
      openSession: (key: string) => {
        if (activateRow(key)) {
          context.options().onOpenSession?.(key);
        }
      },
      closeDelete: () => context.store.set({ delete: null }),
      closeRename: () => context.store.set({ rename: null }),
      openDelete: (key: string) => context.store.set({ delete: key }),
      openRename: (key: string) => context.store.set({ rename: key }),
      beginRowPress: (key: string) => {
        clearTimeout(clearPress);
        context.store.set({
          press: {
            key,
            open: context.store.get().open?.key === key,
          },
        });
      },
      swipe,
      roving,
      closeRow: () => swipe.close(),
      endRowPress: () => {
        clearTimeout(clearPress);
        clearPress = setTimeout(() => {
          context.store.set({ press: null });
        }, 0);
      },
      showRow: (key: string, side: SwipeSide) => swipe.show(key, side),
    };
  },
  slots: (slot) => ({
    root: slot({}),
    row: slot<{ value: string }, SessionSwipeRowState>({
      props: { value: "string" },
      state: (state, { api, key }) => ({
        activate: () => api.activateRow(key),
        close: () => api.closeRow(),
        closeDelete: () => api.closeDelete(),
        closeRename: () => api.closeRename(),
        deleteOpen: state.delete === key,
        openDelete: () => api.openDelete(key),
        openRename: () => api.openRename(key),
        openSession: () => api.openSession(key),
        openSide: state.open?.key === key ? state.open.side : null,
        renameOpen: state.rename === key,
        show: (side) => api.showRow(key, side),
      }),
      attrs: (state, part) => ({
        style: css({ "touch-action": "pan-y" }),
        "data-open": String(state.open?.key === part.key),
        "data-side": state.open?.key === part.key ? state.open.side : undefined,
        tabindex: part.api.roving.tabIndex(state, part),
      }),
      on: {
        keydown: (event, { api, el, key }) => {
          if (api.swipe.keydown(event, key)) {
            if (event.key === "Escape" && el) {
              el.focus();
            }
            return;
          }

          if (event.target === el) {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              api.openSession(key);
              return;
            }

            api.roving.keydown(event, el);
          }
        },
        pointerdown: (event, { api, el, key }) => {
          api.beginRowPress(key);
          if (el) {
            api.swipe.pointerdown(event, key, el);
          }
        },
        pointercancel: (_event, { api }) => api.endRowPress(),
        pointerup: (_event, { api }) => api.endRowPress(),
      },
      bind: (el, part) => {
        const unbindSwipe = part.api.swipe.bindRow(el, part.key);
        const unbindRoving = part.api.roving.bind(el, part);

        return () => {
          unbindRoving();
          unbindSwipe();
        };
      },
    }),
    content: slot<{ value: string }>({
      props: { value: "string" },
      attrs: () => ({
        style: css({
          transform: "translateX(var(--swipe-x, 0px))",
        }),
      }),
      live: live((state, { api, key }) => api.swipe.contentAttrs(state, key)),
    }),
    actions: slot<{ id: string; row: string; side: SwipeSide }>({
      props: {
        id: "id",
        row: "string",
        side: "string",
      },
      attrs: (state, { api, props }) => ({
        ...api.swipe.actionsAttrs(state, props.row, props.side),
        "data-open": String(
          state.open?.key === props.row && state.open.side === props.side,
        ),
      }),
      bind: (el, { api, props }) =>
        api.swipe.bindActions(el, props.row, props.side),
    }),
  }),
  agent: {
    actions: ["showRow", "closeRow", "openSession"],
  },
});

export { sessionSwipe, type SessionSwipeRowState, type SessionSwipeState };
