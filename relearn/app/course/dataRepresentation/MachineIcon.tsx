import type { ReactNode } from "react";

const drawings = {
    pascaline: (
        <>
            <path d="M4 18 10 11H38L44 18V36H4ZM4 18H44" />
            {[11, 20, 29, 38].map((x) => <circle key={x} cx={x - 0.5} cy="27" r="3.2" />)}
        </>
    ),
    jacquard: (
        <>
            <path d="M7 42V8H41V42M7 15H41M13 15V26M19 15V26M25 15V26" />
            <path d="M15 26H33V42H15ZM20 31h.01M28 31h.01M24 36.5h.01M28 36.5h.01" />
        </>
    ),
    babbage: (
        <>
            <path d="M6 8H42M6 41H42" />
            {[13, 24, 35].map((x) => (
                <path key={x} d={`M${x} 8V41M${x - 4} 15h8M${x - 4} 21h8M${x - 4} 27h8M${x - 4} 33h8`} />
            ))}
        </>
    ),
    analogique: (
        <>
            <circle cx="24" cy="24" r="18" />
            <path d="M24 6v4M42 24h-4M24 42v-4M6 24h4M24 24 34 15M24 24 19 31" />
        </>
    ),
    binaire: (
        <>
            <ellipse cx="15" cy="24" rx="7" ry="12" />
            <path d="M29 17 35 12V36M29 36H41" />
        </>
    ),
    z3: (
        <>
            <path d="M5 13H43V35H5Z" />
            <path d="M10 18h.01M17 18h.01M24 18h.01M31 18h.01M38 18h.01M10 30h.01M17 30h.01M24 30h.01M31 30h.01M38 30h.01M12 24H20M28 24H36" />
        </>
    ),
    eniac: (
        <>
            <path d="M15 34V17a9 9 0 0 1 18 0V34ZM13 34H35V39H13ZM18 39V44M24 39V44M30 39V44" />
            <path d="M20 34V20H28V34M20 26H28" />
        </>
    ),
    edvac: (
        <>
            <path d="M11 11H37V37H11ZM18 18H30V30H18ZM18 24H30M24 18V30" />
            <path d="M17 11V5M24 11V5M31 11V5M17 43V37M24 43V37M31 43V37M11 17H5M11 24H5M11 31H5M43 17H37M43 24H37M43 31H37" />
        </>
    ),
} satisfies Record<string, ReactNode>;

export type MachineId = keyof typeof drawings;

export default function MachineIcon({ id, className = "size-14" }: { id: MachineId; className?: string }) {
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
            {drawings[id]}
        </svg>
    );
}
