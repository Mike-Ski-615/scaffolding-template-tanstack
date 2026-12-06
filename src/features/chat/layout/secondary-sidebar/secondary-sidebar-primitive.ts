import {
  bindDrag,
  createChange,
  css,
  definePrimitive,
  dragThreshold,
  isRTL,
  type ChangeDetails,
} from "@ui-sdk/core";
import { scrubTo } from "@ui-sdk/core/number";

import {
  SECONDARY_SIDEBAR_BLUR_PX,
  SECONDARY_SIDEBAR_DEFAULT_WIDTH,
  SECONDARY_SIDEBAR_SHIFT_PX,
} from "./secondary-sidebar-config";

type SecondarySidebarReason = "drag" | "keyboard";

type SecondarySidebarOptions = {
  width?: number;
  onWidthChange?: (
    width: number,
    details: ChangeDetails<SecondarySidebarReason>,
  ) => void;
};

type SecondarySidebarState = {
  width: number;
  draft: number | null;
  landing: number | null;
};

const openWidth = Number.parseInt(SECONDARY_SIDEBAR_DEFAULT_WIDTH, 10);
const collapseRange = {
  min: 0,
  max: openWidth,
  step: 1,
  snap: {
    points: [0, openWidth],
    threshold: openWidth / 2,
  },
};

function widthAt(pointer: number) {
  if (pointer >= openWidth) {
    return { value: openWidth, point: undefined };
  }

  return scrubTo(pointer, collapseRange, { ease: true });
}

const secondarySidebarLayout = definePrimitive({
  name: "secondary-sidebar-layout",
  options: {
    width: "number",
    onWidthChange: "callback",
  },
  controlled: ["width"],
  state: (options: SecondarySidebarOptions): SecondarySidebarState => ({
    width: options.width ?? openWidth,
    draft: null,
    landing: null,
  }),
  sync: (options) =>
    options.width === undefined ? {} : { width: options.width },
  api: (context) => {
    const change = createChange(context);
    const resize = (
      width: number,
      reason: SecondarySidebarReason,
      event?: Event,
    ) => {
      change("width", width === 0 ? 0 : openWidth, { reason, event });
    };
    const collapse = (event?: Event) => {
      if (context.store.get().width === 0) {
        return false;
      }

      resize(0, "keyboard", event);
      return true;
    };
    const open = (event?: Event) => {
      if (context.store.get().width !== 0) {
        return false;
      }

      resize(openWidth, "keyboard", event);
      return true;
    };
    const toggle = (event?: Event) => {
      if (context.store.get().width === 0) {
        resize(openWidth, "keyboard", event);
        return true;
      }

      resize(0, "keyboard", event);
      return true;
    };
    let stop: (() => void) | undefined;

    context.onDestroy(() => stop?.());

    return {
      collapse,
      open,
      toggle,
      keydown(event: KeyboardEvent, el: HTMLElement) {
        const { width } = context.store.get();
        const [collapseKey, openKey] = isRTL(el)
          ? ["ArrowRight", "ArrowLeft"]
          : ["ArrowLeft", "ArrowRight"];

        if (event.key === "Enter") {
          event.preventDefault();
          toggle(event);
          return true;
        }

        if (event.key === collapseKey && width > 0) {
          event.preventDefault();
          resize(0, "keyboard", event);
          return true;
        }

        if (event.key === openKey && width === 0) {
          event.preventDefault();
          resize(openWidth, "keyboard", event);
          return true;
        }

        return false;
      },
      pointerdown(event: PointerEvent, el: HTMLElement) {
        const root = el.parentElement;

        if (event.button !== 0 || !root) {
          return;
        }

        stop?.();
        stop = bindDrag(el, event, {
          threshold: dragThreshold,
          cancelOnEscape: true,
          onMove: ({ x }) => {
            const box = root.getBoundingClientRect();
            const pointer = isRTL(root) ? box.right - x : x - box.left;
            const { value, point } = widthAt(pointer);

            context.store.set({
              draft: value,
              landing: point ?? null,
            });
          },
          onEnd: (end, canceled) => {
            const { draft, landing } = context.store.get();
            stop = undefined;
            context.store.set({ draft: null, landing: null });

            if (!canceled && draft !== null) {
              resize(landing ?? draft, "drag", end);
            }
          },
        });
      },
    };
  },
  slots: (slot) => ({
    root: slot({
      attrs: (state) => {
        const width = state.draft ?? state.width;
        const visualDistance = 1 - Math.min(1, Math.max(0, width / openWidth));

        return {
          style: css({
            "--secondary-sidebar-width": `${width}px`,
            "--secondary-sidebar-blur": `${visualDistance * SECONDARY_SIDEBAR_BLUR_PX}px`,
            "--secondary-sidebar-shift": `${visualDistance * SECONDARY_SIDEBAR_SHIFT_PX}px`,
          }),
          "data-collapsed": width === 0 ? "" : undefined,
          "data-dragging": state.draft === null ? undefined : "",
          "data-landing":
            state.landing === null
              ? undefined
              : state.landing === 0
                ? "collapsed"
                : "open",
        };
      },
    }),
    divider: slot({
      role: "separator",
      keys: ["Enter", "ArrowLeft", "ArrowRight"],
      attrs: (state) => {
        const width = state.draft ?? state.width;

        return {
          "aria-orientation": "vertical",
          "aria-valuemax": String(openWidth),
          "aria-valuemin": "0",
          "aria-valuenow": String(Math.round(width)),
          "aria-valuetext":
            width === 0 ? "已折叠" : `${Math.round(width)} 像素`,
          style: "touch-action:none",
          tabindex: "0",
        };
      },
      on: {
        dblclick: (event, { api }) => api.toggle(event),
        keydown: (event, { api, el }) => {
          if (el) {
            api.keydown(event, el);
          }
        },
        pointerdown: (event, { api, el }) => {
          if (el) {
            api.pointerdown(event, el);
          }
        },
      },
    }),
  }),
  agent: {
    actions: ["open", "collapse", "toggle"],
  },
});

export {
  openWidth as SECONDARY_SIDEBAR_OPEN_WIDTH,
  secondarySidebarLayout,
  type SecondarySidebarOptions,
  type SecondarySidebarState,
};
