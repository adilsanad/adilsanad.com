/**
 * Writes src/ds/palettes.css: the site's brand colours, turned to other hues. Run `node scripts/palettes.mjs` after
 * changing tokens.css. Each colour keeps its lightness, so text stays as readable as it is in the original orange.
 */
import { readFileSync, writeFileSync } from "node:fs";

/** How far to turn each palette from orange, how much darker its strongest colours are, and how much of their strength they keep. */
const PALETTES = { blue: { turn: 208, darken: 0.06 }, purple: { turn: 248, darken: 0.07 }, baby: { turn: 183, darken: -0.05, keep: 0.62 } };
/** These mean the same thing in every palette. */
const FIXED = /^--(tag-|sky|sheet|wash-)/;

const folder = new URL("../src/ds/", import.meta.url);
const tokens = readFileSync(new URL("tokens.css", folder), "utf8");

const toLinear = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const toGamma = (v) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
const toOklch = (rgb) => {
    const [r, g, b] = rgb.map((v) => toLinear(v / 255));
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
    const bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
    return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, Math.hypot(a, bb), Math.atan2(bb, a)];
};
const toRgb = ([L, C, h]) => {
    const a = C * Math.cos(h);
    const b = C * Math.sin(h);
    const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
    const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
    const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
    return [
        4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
        -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
        -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
    ];
};
const turned = (rgb, { turn, darken, keep = 1 }) => {
    const [L, C, h] = toOklch(rgb);
    const strong = C > 0.1 && L > 0.55;
    const lightness = strong ? L - darken : L;
    // Some hues can't be as strong as orange, so weaken them until they fit.
    let chroma = strong ? C * keep : C;
    let result;
    do {
        result = toRgb([lightness, chroma, h + (turn * Math.PI) / 180]);
        chroma -= 0.002;
    } while (chroma > 0 && result.some((v) => v < -0.0005 || v > 1.0005));
    return result.map((v) => Math.round(255 * toGamma(Math.min(1, Math.max(0, v)))));
};

/** The declarations in a block that have a colour to turn, as [name, rgb, alpha]. */
const colours = (selector) => {
    const block = tokens.slice(tokens.indexOf(`${selector} {`)).split("\n}")[0];
    return [...block.matchAll(/(--[\w-]+):\s*(#[0-9a-f]{6}|rgb\([^)]+\))/g)]
        .map(([, name, value]) => {
            if (value[0] === "#") return [name, [1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16))];
            const [r, g, b, alpha] = value.match(/[\d.]+/g).map(Number);
            return [name, [r, g, b], alpha];
        })
        .filter(([name, [r, g, b]]) => !FIXED.test(name) && !(r === g && g === b));
};

const rule = (selector, theme, palette) => {
    const lines = colours(theme).map(([name, rgb, alpha]) => {
        const value = turned(rgb, palette);
        const hex = `#${value.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
        return `    ${name}: ${alpha === undefined ? hex : `rgb(${value.join(" ")} / ${alpha})`};`;
    });
    return `${selector} {\n${lines.join("\n")}\n}`;
};

const rules = Object.entries(PALETTES).flatMap(([name, palette]) => [
    rule(`[data-palette="${name}"]:not([data-theme="dark"])`, ":root", palette),
    rule(`[data-palette="${name}"][data-theme="dark"]`, '[data-theme="dark"]', palette),
]);
writeFileSync(new URL("palettes.css", folder), `/* Made by scripts/palettes.mjs from tokens.css. Change those instead. */\n${rules.join("\n\n")}\n`);
