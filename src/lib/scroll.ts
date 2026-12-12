export const NAV_SCROLL_THRESHOLD = 8;

export function isScrolled(scrollY: number, threshold = NAV_SCROLL_THRESHOLD): boolean {
  return scrollY > threshold;
}
