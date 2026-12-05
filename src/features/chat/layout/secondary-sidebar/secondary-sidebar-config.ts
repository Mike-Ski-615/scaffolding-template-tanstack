export const SESSION_ROW_HEIGHT_PX = 76
export const SECONDARY_SIDEBAR_MAX_WIDTH_PX = 320
export const SECONDARY_SIDEBAR_SNAP_THRESHOLD_PX = 150
export const SECONDARY_SIDEBAR_BLUR_PX = 6
export const SECONDARY_SIDEBAR_SHIFT_PX = -2

export function clampSecondaryWidth(widthPx: number) {
  return Math.min(SECONDARY_SIDEBAR_MAX_WIDTH_PX, Math.max(0, widthPx))
}
