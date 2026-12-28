import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

export type Theme = "light" | "dark";
/** The brand colours. All but the first are in palettes.css. */
const PALETTES = ["orange", "blue", "purple", "baby"];

/** index.html reads the same key before the first paint, so the page never flashes the wrong theme. */
const KEY = "theme";
/** Kept for the visit only, so the site always greets people in orange. index.html reads this one too. */
const PALETTE_KEY = "palette";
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

/** Matches the browser's own bar to the page. */
const paintBar = () => {
    const page = getComputedStyle(root).getPropertyValue("--page").trim();
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", page);
};
const apply = (theme: Theme) => {
    root.dataset.theme = theme;
    paintBar();
    listeners.forEach((listener) => listener());
};

// Until someone picks a theme here, follow their device.
device.addEventListener("change", ({ matches }) => {
    if (!saved()) apply(matches ? "dark" : "light");
});

let latest: ViewTransition | undefined;

/** Makes a change to the page's colours, opening the new ones in a circle from the given point. */
const reveal = (change: () => void, x: number, y: number) => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || !document.startViewTransition) return change();

    root.classList.add("theme-switching");
    const transition = document.startViewTransition(() => flushSync(change));
    latest = transition;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    transition.ready
        .then(() =>
            root.animate(
                { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
                { duration: 620, easing: "cubic-bezier(0.5, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" }
            )
        )
        .catch(() => undefined);
    // Another change may have started before this one finished.
    transition.finished.finally(() => {
        if (latest === transition) root.classList.remove("theme-switching");
    });
};

const switchTo = (theme: Theme, x: number, y: number) => {
    try {
        localStorage.setItem(KEY, theme);
    } catch {
        // Private windows may refuse. The theme still changes for this visit.
    }
    reveal(() => apply(theme), x, y);
};

/** Moves the whole site on to the next set of brand colours. */
export const nextPalette = (x: number, y: number) => {
    const palette = PALETTES[(PALETTES.indexOf(root.dataset.palette ?? PALETTES[0]) + 1) % PALETTES.length];
    try {
        sessionStorage.setItem(PALETTE_KEY, palette);
    } catch {
        // As above.
    }
    reveal(
        () => {
            root.dataset.palette = palette;
            paintBar();
        },
        x,
        y
    );
};

/** The current theme, and a function that changes to the other one. */
export const useTheme = () => {
    const theme = useSyncExternalStore((listener) => {
        listeners.add(listener);
        return () => listeners.delete(listener);
    }, current);
    return { theme, toggle: (x: number, y: number) => switchTo(theme === "dark" ? "light" : "dark", x, y) };
};
