import type { ReactNode } from "react";

/** Cadre commun aux icônes d'étapes : les tracés propres à chaque cours sont passés en children. */
export default function StepIcon({ children, className = "size-14" }: { children: ReactNode; className?: string }) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 48 48"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            {children}
        </svg>
    );
}
