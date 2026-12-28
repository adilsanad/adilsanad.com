const COLOURS = {
    orange: "text-(--tag-orange)",
    brown: "text-(--tag-brown)",
    red: "text-(--tag-red)",
    green: "text-(--tag-green)",
    blue: "text-(--tag-blue)",
    purple: "text-(--tag-purple)",
} as const;

export interface BadgeProps {
    label: string;
    color?: keyof typeof COLOURS;
}

/** The border and fill are lighter mixes of the text colour. */
const Badge = ({ label, color = "orange" }: BadgeProps) => (
    <span className={`block px-3 py-2 md:px-4 md:py-3 rounded-[5px] border border-current/30 bg-current/10 ${COLOURS[color]}`}>{label}</span>
);

export default Badge;
