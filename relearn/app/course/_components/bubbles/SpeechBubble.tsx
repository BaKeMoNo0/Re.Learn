import type { ReactNode, SVGProps } from "react";

type BubbleVariant = "narration" | "dialogue" | "thought";

type BubbleTail = "top" | "bottom" | "left" | "right" | "none";

type SpeechBubbleProps = {
    children: ReactNode;
    variant?: BubbleVariant;
    tail?: BubbleTail;
    className?: string;
};

const bubbleStyles: Record<BubbleVariant, string> = {
    narration: "text-[#454536] font-medium",
    dialogue: "text-[#303027] font-medium",
    thought: "text-[#454536] italic",
};

const rectangle = "M 0 0 H 196 V 96 H 0 Z";

// La queue de la bulle de dialogue peut pointer dans plusieurs directions.
const dialoguePaths: Record<BubbleTail, string> = {
    bottom: "M 0 0 H 196 V 78 H 125 L 110 96 L 95 78 H 0 Z",
    top: "M 0 22 H 95 L 110 4 L 125 22 H 196 V 96 H 0 Z",
    left: "M 22 0 H 196 V 96 H 22 V 62 L 0 50 L 22 38 Z",
    right: "M 0 0 H 178 V 38 L 196 50 L 178 62 V 96 H 0 Z",
    none: rectangle,
};

const thoughtPath =
    "M 100 4 C 150 0 198 18 196 50 C 198 82 150 98 100 96 C 50 98 2 82 4 50 C 2 18 50 0 100 4 Z";

function getOutline(variant: BubbleVariant, tail: BubbleTail): SVGProps<SVGPathElement> {
    switch (variant) {
        case "narration":
            return { d: rectangle, strokeWidth: 1 };
        case "thought":
            return { d: thoughtPath, strokeWidth: 2, strokeDasharray: "4 2" };
        case "dialogue":
            return { d: dialoguePaths[tail], strokeWidth: 2, strokeLinejoin: "round" };
    }
}

export default function SpeechBubble({
    children,
    variant = "dialogue",
    tail = "bottom",
    className = "",
}: SpeechBubbleProps) {
    return (
        <div
            className={`
                relative isolate
                min-w-0
                ${bubbleStyles[variant]}
                ${className}
            `}
        >
            <svg
                viewBox="0 0 200 100"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full"
                aria-hidden="true"
            >
                <path
                    fill="white"
                    stroke="#454536"
                    vectorEffect="non-scaling-stroke"
                    {...getOutline(variant, tail)}
                />
            </svg>

            <div className="relative px-3 py-2">
                {children}
            </div>
        </div>
    );
}
