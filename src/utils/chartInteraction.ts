export interface ArmedMilestone {
  timestamp: number
  tappedAt: number
}

export const milestoneHitRadius = 16

// When hit areas overlap, use the nearest dot. Between dots, preserve horizontal scrubbing.
export function nearestMilestone<T>(
  points: T[],
  x: (point: T) => number,
  y: (point: T) => number,
  pointerX: number,
  pointerY: number,
  touch: boolean,
): T | null {
  let direct: T | null = null
  let horizontal: T | null = null
  let radius = milestoneHitRadius
  let snap = touch ? 24 : 12
  for (const point of points) {
    const dx = Math.abs(x(point) - pointerX)
    const distance = Math.hypot(dx, y(point) - pointerY)
    if (distance <= radius) {
      radius = distance
      direct = point
    }
    if (dx < snap) {
      snap = dx
      horizontal = point
    }
  }
  return direct ?? horizontal
}

export function shouldPreviewMilestone(
  timestamp: number,
  previous: ArmedMilestone | null,
  now: number,
  touchInput: boolean,
  keyboard: boolean,
): boolean {
  return (
    touchInput &&
    !keyboard &&
    (!previous || previous.timestamp !== timestamp || now - previous.tappedAt > 900)
  )
}
