
import type { ReactNode } from "react";

type PanelShape =
    | "rectangle"
    | "slanted"
    | "cut-corner"
    | "trapezoid";

type PanelProps = {
    children: ReactNode;
    shape?: PanelShape;
    className?: string;
};

const shapes: Record<PanelShape, string> = {
    rectangle: "",
    slanted: "[clip-path:polygon(0_0,100%_0,96%_100%,0_100%)]",
    "cut-corner": "[clip-path:polygon(0_0,92%_0,100%_12%,100%_100%,0_100%)]",
    trapezoid: "[clip-path:polygon(5%_0,100%_0,95%_100%,0_100%)]",
};

export default function Panel({
    children,
    shape = "rectangle",
    className = "",
}: PanelProps) {
    return (
        <article
            className={`
                relative overflow-hidden
                ${shapes[shape]}
                ${className}
            `}
        >
            {children}
        </article>
    );
}
