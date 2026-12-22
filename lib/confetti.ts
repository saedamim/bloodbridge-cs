/** Red and warm colours that match the BloodBridge theme. */
const COLORS = ["#dc2626", "#f43f5e", "#fb7185", "#fbbf24", "#ffffff"];

/** Two bursts from the bottom corners. Skipped for people who prefer reduced motion. */
export async function celebrate() {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // loaded only when needed, so it never slows the first page load
  const { default: confetti } = await import("canvas-confetti");
  const shared = { particleCount: 90, spread: 70, startVelocity: 55, colors: COLORS, zIndex: 9999 };
  confetti({ ...shared, angle: 60, origin: { x: 0, y: 0.85 } });
  confetti({ ...shared, angle: 120, origin: { x: 1, y: 0.85 } });
}
