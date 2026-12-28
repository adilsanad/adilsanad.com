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
    const { elementRef, animationClasses, animationStyle } = useScrollAnimation({ delay, threshold: 0 });
    return (
        <div id={id} ref={elementRef} className={`${animationClasses} ${className}`} style={animationStyle}>
            {children}
        </div>
    );
};

export default Reveal;
