import { useEffect } from "react";
export function useScrollTheme() {
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    function update() {
      frame = 0;
      const range = document.documentElement.scrollHeight - innerHeight;
      const progress =
        range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0;
      const style = document.body.style;
      style.setProperty("--progress", String(progress));
      style.setProperty(
        "--hue",
        String(motion.matches ? 266 : 266 - 290 * progress),
      );
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
}
