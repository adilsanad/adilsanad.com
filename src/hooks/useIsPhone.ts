import { useSyncExternalStore } from "react";

const phone = window.matchMedia("(max-width: 767px)");

/** True below the md breakpoint, for the few places where markup has to differ and CSS can't do it. */
export const useIsPhone = () =>
    useSyncExternalStore(
        (listener) => {
            phone.addEventListener("change", listener);
            return () => phone.removeEventListener("change", listener);
        },
        () => phone.matches
    );
