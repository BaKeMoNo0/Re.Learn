
import type { ReactNode } from "react";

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

function BubbleShape({
    variant,
    tail,
}: {
    variant: BubbleVariant;
    tail: BubbleTail;
}) {
    if (variant === "narration") {
        return (
            <svg
                viewBox="0 0 200 100"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full"
                aria-hidden="true"
            >
                <path
                    d="M 0 0 H 196 V 96 H 0 Z" // M 4 4 H 196 V 82 H 115 L 100 96 L 85 82 H 4 Z
                    fill="white"
                    stroke="#454536"
                    strokeWidth="1"
                    vectorEffect="non-scaling-stroke"
                />
            </svg>
        );
    }

    if (variant === "thought") {
        return (
            <svg
                viewBox="0 0 200 100"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full"
                aria-hidden="true"
            >
                <path
                    d="M 100 4 C 150 0 198 18 196 50 C 198 82 150 98 100 96 C 50 98 2 82 4 50 C 2 18 50 0 100 4 Z"
                    fill="white"
                    stroke="#454536"
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                    strokeDasharray="4 2"
                />
            </svg>
        );
    }

    // For dialogue bubbles, we can have a tail pointing in different directions
    const paths: Record<BubbleTail, string> = {
        bottom: "M 0 0 H 196 V 78 H 125 L 110 96 L 95 78 H 0 Z",
        top: "M 0 22 H 95 L 110 4 L 125 22 H 196 V 96 H 0 Z",
        left: "M 22 0 H 196 V 96 H 22 V 62 L 0 50 L 22 38 Z",
        right: "M 0 0 H 178 V 38 L 196 50 L 178 62 V 96 H 0 Z",
        none: "M 0 0 H 196 V 96 H 0 Z",
    };

    return (
        <svg
            viewBox="0 0 200 100"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full"
            aria-hidden="true"
        >
            <path
                d={paths[tail]}
                fill="white"
                stroke="#454536"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
                strokeLinejoin="round"
            />
        </svg>
    );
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
            <BubbleShape variant={variant} tail={tail} />

            <div className="relative px-3 py-2">
                {children}
            </div>
        </div>
    );
}
