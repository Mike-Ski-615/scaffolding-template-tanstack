import {
  createSwipeActions,
  css,
  definePrimitive,
  live,
  type SwipeDraft,
  type SwipeOpen,
  type SwipeSide,
} from "@ui-sdk/core"

type SessionSwipeState = {
  open: SwipeOpen | null
  swiping: SwipeDraft | null
}

type SessionSwipeRowState = {
  close: () => boolean
  openSide: SwipeSide | null
  show: (side: SwipeSide) => boolean
}

const sessionSwipe = definePrimitive({
  name: "session-swipe",
  state: (): SessionSwipeState => ({
    open: null,
    swiping: null,
  }),
  live: ["swiping"],
  api: (context) => {
    const swipe = createSwipeActions(context, {
      key: "open",
      draft: "swiping",
    })

    return {
      swipe,
      closeRow: () => swipe.close(),
      showRow: (key: string, side: SwipeSide) => swipe.show(key, side),
    }
  },
  slots: (slot) => ({
    root: slot({}),
    row: slot<{ value: string }, SessionSwipeRowState>({
      props: { value: "string" },
      state: (state, { api, key }) => ({
        close: () => api.closeRow(),
        openSide: state.open?.key === key ? state.open.side : null,
        show: (side) => api.showRow(key, side),
      }),
      attrs: (state, { key }) => ({
        style: css({ "touch-action": "pan-y" }),
        "data-open": String(state.open?.key === key),
        "data-side":
          state.open?.key === key ? state.open.side : undefined,
        tabindex: "-1",
      }),
      on: {
        keydown: (event, { api, el, key }) => {
          const handled = api.swipe.keydown(event, key)

          if (handled && event.key === "Escape" && el) {
            const content = el.querySelector<HTMLElement>(
              '[data-slot="session-swipe-content"] button'
            )
            content?.focus()
          }
        },
        pointerdown: (event, { api, el, key }) => {
          if (el) {
            api.swipe.pointerdown(event, key, el)
          }
        },
      },
      bind: (el, { api, key }) => api.swipe.bindRow(el, key),
    }),
    content: slot<{ value: string }>({
      props: { value: "string" },
      attrs: () => ({
        style: css({
          transform: "translateX(var(--swipe-x, 0px))",
        }),
      }),
      live: live((state, { api, key }) =>
        api.swipe.contentAttrs(state, key)
      ),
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
          state.open?.key === props.row &&
            state.open.side === props.side
        ),
      }),
      bind: (el, { api, props }) =>
        api.swipe.bindActions(el, props.row, props.side),
    }),
  }),
  agent: {
    actions: ["showRow", "closeRow"],
  },
})

export {
  sessionSwipe,
  type SessionSwipeRowState,
  type SessionSwipeState,
}
