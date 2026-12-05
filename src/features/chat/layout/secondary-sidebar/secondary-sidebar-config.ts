export const SESSION_ROW_HEIGHT_PX = 76
export const SESSION_ACTION_SIZE_PX = 40
export const SESSION_SNAP_POINT_PX = 116
export const SESSION_POSITION_THRESHOLD_PX = 58
export const SESSION_FIRST_ACTION_THRESHOLD_PX = 44
export const SESSION_SECOND_ACTION_THRESHOLD_PX = 88
export const SESSION_DRAG_ELASTIC = 0.05
export const SECONDARY_SIDEBAR_MAX_WIDTH_PX = 320
export const SECONDARY_SIDEBAR_SNAP_THRESHOLD_PX = 150
export const SECONDARY_SIDEBAR_BLUR_PX = 6
export const SECONDARY_SIDEBAR_SHIFT_PX = -2

export function clampSecondaryWidth(widthPx: number) {
  return Math.min(SECONDARY_SIDEBAR_MAX_WIDTH_PX, Math.max(0, widthPx))
}

export const SESSION_ROW_SPRING_CONFIG = {
  type: "spring",
  duration: 0.35,
  bounce: 0.1,
} as const
