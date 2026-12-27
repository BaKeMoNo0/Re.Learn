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
    narration: "border",
    dialogue: "border-2 rounded-2xl",
    thought: "border-2 border-dashed rounded-[2rem] italic",
};

// La queue est un carré tourné dont seuls deux bords sont visibles.
const tailStyles: Record<Exclude<BubbleTail, "none">, string> = {
    top: "-top-[9px] left-8 border-l-2 border-t-2",
    bottom: "-bottom-[9px] left-8 border-b-2 border-r-2",
    left: "-left-[9px] top-5 border-b-2 border-l-2",
    right: "-right-[9px] top-5 border-r-2 border-t-2",
};

export default function SpeechBubble({
    children,
    variant = "dialogue",
    tail = "bottom",
    className = "",
}: SpeechBubbleProps) {
    return (
        <div
            className={`relative min-w-0 border-ink bg-paper px-4 py-3 font-medium text-ink ${bubbleStyles[variant]} ${className}`}
        >
            {children}

            {variant === "dialogue" && tail !== "none" && (
                <span
                    aria-hidden="true"
                    className={`absolute size-4 rotate-45 border-ink bg-paper ${tailStyles[tail]}`}
                />
            )}
        </div>
    );
}
