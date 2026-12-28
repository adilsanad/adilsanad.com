import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

export type Theme = "light" | "dark";

/** index.html reads the same key before the first paint, so the page never flashes the wrong theme. */
const KEY = "theme";
const root = document.documentElement;
const device = window.matchMedia("(prefers-color-scheme: dark)");
const listeners = new Set<() => void>();

const saved = () => {
    try {
        return localStorage.getItem(KEY) as Theme | null;
    } catch {
        return null;
    }
};
const current = (): Theme => (root.dataset.theme === "dark" ? "dark" : "light");

const apply = (theme: Theme) => {
    root.dataset.theme = theme;
    const page = getComputedStyle(root).getPropertyValue("--page").trim();
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", page);
    listeners.forEach((listener) => listener());
};

// Until someone picks a theme here, follow their device.
device.addEventListener("change", ({ matches }) => {
    if (!saved()) apply(matches ? "dark" : "light");
});

/** Changes the theme, opening the new one in a circle from the given point. */
const switchTo = (theme: Theme, x: number, y: number) => {
    try {
        localStorage.setItem(KEY, theme);
    } catch {
        // Private windows may refuse. The theme still changes for this visit.
    }
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || !document.startViewTransition) return apply(theme);

    root.classList.add("theme-switching");
    const transition = document.startViewTransition(() => flushSync(() => apply(theme)));
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    transition.ready
        .then(() =>
            root.animate(
                { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
                { duration: 620, easing: "cubic-bezier(0.5, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" }
            )
        )
        .catch(() => undefined);
    transition.finished.finally(() => root.classList.remove("theme-switching"));
};

/** The current theme, and a function that changes to the other one. */
export const useTheme = () => {
    const theme = useSyncExternalStore((listener) => {
        listeners.add(listener);
        return () => listeners.delete(listener);
    }, current);
    return { theme, toggle: (x: number, y: number) => switchTo(theme === "dark" ? "light" : "dark", x, y) };
};
