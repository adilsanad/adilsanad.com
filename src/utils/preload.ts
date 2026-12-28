/** The text styles the site opens with. */
const FONTS = ['700 1em "Averia Serif Libre"', '400 1em "Averia Libre"', '400 1em "Albert Sans"', '500 1em "Albert Sans"'];

const loadImage = (src: string) => {
    const image = new Image();
    image.src = src;
    return image.decode();
};

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

interface PreloadOptions {
    images?: string[];
    /** Shortest time to take, so a loader doesn't flash past. */
    atLeast?: number;
    /** Give up waiting after this long and show the page with whatever has arrived. */
    atMost?: number;
    /** Called with a share from 0 to 1 as each file arrives. */
    onProgress?: (share: number) => void;
}

/** Loads the site's fonts and the given images. A file that fails never holds up the page. */
export const preload = async ({ images = [], atLeast = 0, atMost = 8000, onProgress }: PreloadOptions = {}) => {
    const files = [...FONTS.map((font) => document.fonts.load(font)), ...images.map(loadImage)];
    let settled = 0;
    const tracked = files.map((file) =>
        file.then(
            () => undefined,
            () => undefined
        ).then(() => onProgress?.(++settled / files.length))
    );
    await Promise.all([Promise.race([Promise.all(tracked), wait(atMost)]), wait(atLeast)]);
};

/** Fetches images for pages people are likely to open next, once the browser has nothing better to do. */
export const preloadWhenIdle = (images: string[]) => {
    const start = () => images.forEach((src) => loadImage(src).catch(() => undefined));
    if ("requestIdleCallback" in window) window.requestIdleCallback(start);
    else setTimeout(start, 1500);
};
