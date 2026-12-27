/**
 * A flat drawing turned sideways would vanish, so a turning logo is a stack of the same picture.
 * depth is a share of the door art's width. Only the back copy carries the soft shadow, or it would add up to black.
 */
export function Thick({ layers, depth, shadowed }: { layers: number; depth: number; shadowed?: string }) {
  return Array.from({ length: layers }, (_, i) => (
    <i key={i} className={i === 0 ? shadowed : undefined} style={{ transform: `translateZ(${((i / (layers - 1) - 0.5) * depth).toFixed(3)}cqw)` }} />
  ));
}
