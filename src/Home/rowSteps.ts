/**
 * Moves the project row one card at a time. The page still scrolls underneath, so links, the scrollbar
 * and the back button keep working: this decides which scroll positions it may rest at.
 */

interface Row {
    /** Scroll position of the first card, and the distance from one card to the next. */
    start: number;
    step: number;
    /** Index of the last card. */
    last: number;
}

/** How far a push has to travel before it counts, in pixels. */
const MIN_PUSH = 12;
/** A pause this long means the next wheel event starts a new push. */
const NEW_PUSH_GAP = 180;
/** The soonest one long push can move on to another card. */
const REPEAT_AFTER = 480;
/** How long after the last wheel event to keep hold of the card, and how long after any scroll to settle on one. */
const HOLD = 260;
const SETTLE = 150;

const mean = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;

/** Tells one push from the next. A trackpad keeps sending events after the fingers lift, and those must not count again. */
const createPushes = () => {
    let sizes: number[] = [];
    let direction = 0;
    let lastTime = 0;
    let travelled = 0;
    let waiting = false;
    let usedAt = 0;

    return {
        /** Takes a wheel event and says whether it should do something. */
        read: (delta: number, time: number) => {
            const size = Math.abs(delta);
            if (time - lastTime > NEW_PUSH_GAP || Math.sign(delta) !== direction) {
                sizes = [];
                travelled = 0;
                waiting = true;
            }
            lastTime = time;
            direction = Math.sign(delta);
            travelled += size;
            sizes = [...sizes, size].slice(-8);
            // Coasting always slows down, so a push that holds its speed is still being made.
            const held = sizes.length === 8 && mean(sizes) > 20 && mean(sizes.slice(4)) >= mean(sizes.slice(0, 4));
            if (held && time - usedAt > REPEAT_AFTER) waiting = true;
            return waiting && travelled >= MIN_PUSH;
        },
        use: (time: number) => {
            waiting = false;
            usedAt = time;
            sizes = [];
        },
    };
};

export const stepThroughRow = (stage: HTMLElement, getRow: () => Row) => {
    const pushes = createPushes();
    /** The card being held in place while a push coasts to a stop. */
    let held: number | null = null;
    let leaving = false;
    let touching = false;
    let swipe: { x: number; y: number } | null = null;
    let holdTimer = 0;
    let settleTimer = 0;

    const position = (index: number) => {
        const { start, step } = getRow();
        return start + index * step;
    };
    const jump = (index: number) => window.scrollTo({ top: position(index), behavior: "instant" });
    const isInside = () => window.scrollY > position(0) - 2 && window.scrollY < position(getRow().last) + 2;
    const nearest = () => {
        const { start, step, last } = getRow();
        return Math.min(last, Math.max(0, Math.round((window.scrollY - start) / step)));
    };

    const release = () => {
        clearTimeout(holdTimer);
        held = null;
    };
    const hold = (index: number) => {
        held = index;
        jump(index);
        clearTimeout(holdTimer);
        holdTimer = window.setTimeout(() => {
            jump(index);
            release();
        }, HOLD);
    };

    const onWheel = (event: WheelEvent) => {
        if (event.ctrlKey) return;
        const sideways = Math.abs(event.deltaX) > Math.abs(event.deltaY);
        const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
        const delta = (sideways ? event.deltaX : event.deltaY) * unit;
        if (!delta) return;
        const { last } = getRow();
        const act = pushes.read(delta, event.timeStamp);

        if (held === null && !isInside()) {
            const y = window.scrollY;
            const above = y < position(0);
            const arrives = above ? delta > 0 && y + delta >= position(0) : delta < 0 && y + delta <= position(last);
            if (sideways || !arrives) return;
            // Stop at the first card reached, and let the rest of this push go.
            event.preventDefault();
            pushes.use(event.timeStamp);
            leaving = false;
            hold(above ? 0 : last);
            return;
        }

        const current = held ?? nearest();
        const next = current + Math.sign(delta);
        const atEnd = next < 0 || next > last;
        if (act) leaving = atEnd && !sideways;
        if (leaving) return release();
        event.preventDefault();
        if (act) pushes.use(event.timeStamp);
        hold(act && !atEnd ? next : current);
    };

    const settle = () => {
        if (touching || held !== null) return;
        const { last } = getRow();
        const slack = window.innerHeight * 0.15;
        const y = window.scrollY;
        if (y < position(0) - slack || y > position(last) + slack) return;
        const index = nearest();
        if (Math.abs(y - position(index)) < 2) return;
        // Past the last card the next section is on screen, so it has to be seen moving back.
        if (y > position(last)) window.scrollTo({ top: position(last), behavior: "smooth" });
        else jump(index);
    };
    const settleSoon = () => {
        clearTimeout(settleTimer);
        settleTimer = window.setTimeout(settle, SETTLE);
    };
    const onScroll = () => {
        // The browser can finish a scroll it had already started, so put the card back.
        if (held !== null && Math.abs(window.scrollY - position(held)) > 1) jump(held);
        settleSoon();
    };

    const onKeyDown = (event: KeyboardEvent) => {
        release();
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || !isInside()) return;
        const direction = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
        const next = nearest() + (direction ?? 0);
        if (!direction || next < 0 || next > getRow().last) return;
        event.preventDefault();
        jump(next);
    };

    const onTouchStart = (event: TouchEvent) => {
        touching = true;
        release();
        const [touch] = event.touches;
        swipe = event.touches.length === 1 && isInside() && stage.contains(event.target as Node) ? { x: touch.clientX, y: touch.clientY } : null;
    };
    const onTouchEnd = (event: TouchEvent) => {
        touching = event.touches.length > 0;
        const [touch] = event.changedTouches;
        if (swipe && event.type === "touchend") {
            const x = swipe.x - touch.clientX;
            const y = swipe.y - touch.clientY;
            if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y) * 1.4) jump(Math.min(getRow().last, Math.max(0, nearest() + Math.sign(x))));
        }
        swipe = null;
        settleSoon();
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", release);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });

    return {
        goTo: jump,
        /** Where the page is, or where it is being held. */
        scroll: () => (held === null ? window.scrollY : position(held)),
        destroy: () => {
            clearTimeout(settleTimer);
            release();
            window.removeEventListener("wheel", onWheel);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("keydown", onKeyDown);
            window.removeEventListener("pointerdown", release);
            window.removeEventListener("touchstart", onTouchStart);
            window.removeEventListener("touchend", onTouchEnd);
            window.removeEventListener("touchcancel", onTouchEnd);
        },
    };
};
