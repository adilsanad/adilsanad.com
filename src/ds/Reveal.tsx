import { ReactNode } from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

interface RevealProps {
    children: ReactNode;
    className?: string;
    id?: string;
    delay?: number;
}

/** Rises and fades in the first time it is scrolled to. */
const Reveal = ({ children, className = "", id, delay }: RevealProps) => {
    const { elementRef, animationClasses } = useScrollAnimation({ delay, threshold: 0.1 });
    return (
        <div id={id} ref={elementRef} className={`${animationClasses} ${className}`}>
            {children}
        </div>
    );
};

export default Reveal;
