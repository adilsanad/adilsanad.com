import { useTheme } from "./theme";
import { MoonIcon, SunIcon } from "./icons";

const ThemeToggle = ({ className = "" }: { className?: string }) => {
    const { theme, toggle } = useTheme();
    const label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
    return (
        <button
            type="button"
            className={className}
            aria-label={label}
            title={label}
            onClick={({ currentTarget }) => {
                const { left, top, width, height } = currentTarget.getBoundingClientRect();
                toggle(left + width / 2, top + height / 2);
            }}
        >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
        </button>
    );
};

export default ThemeToggle;
