export const stickyTop = (viewportHeight: number, columnHeight: number): number =>
  Math.min(120, viewportHeight - columnHeight - 24);
