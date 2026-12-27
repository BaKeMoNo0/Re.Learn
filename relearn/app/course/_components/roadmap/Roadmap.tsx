import Link from "next/link";
import type { ReactNode } from "react";

export type RoadmapStep = {
    id: string;
    name: string;
    /** Ce que l'étape apporte, en un ou deux mots. */
    role: string;
    icon: ReactNode;
};

type Props = {
    steps: RoadmapStep[];
    completed: number;
    baseHref: string;
    /** Affiché au bout du chemin une fois toutes les étapes terminées. */
    goal: string;
};

// Position des étapes en %, en serpentin : 8 étapes puis l'arrivée.
const positions = [
    [15, 14], [49, 9], [83, 15],
    [83, 47], [50, 42], [16, 48],
    [16, 80], [49, 75], [83, 81],
];

function getSegment(index: number) {
    const [x1, y1] = positions[index];
    const [x2, y2] = positions[index + 1];

    // Dans un virage, la courbe passe par l'extérieur de la carte.
    const isTurn = x1 === x2;
    const bend = isTurn ? (x1 > 50 ? 104 : -5) : (x1 + x2) / 2;

    return `M ${x1} ${y1} C ${bend} ${y1} ${bend} ${y2} ${x2} ${y2}`;
}

type NodeState = "done" | "open" | "locked";

const circleStyles: Record<NodeState, string> = {
    done: "bg-ink text-paper",
    open: "bg-paper group-hover:bg-ink group-hover:text-paper",
    locked: "border-dashed bg-paper",
};

function RoadmapNode({ state, icon, name, detail }: {
    state: NodeState;
    icon: ReactNode;
    name: string;
    detail: string;
}) {
    return (
        <span className="flex items-center gap-4 lg:flex-col lg:gap-2 lg:text-center">
            <span className={`flex size-24 shrink-0 items-center justify-center rounded-full border-2 border-ink text-3xl transition-colors motion-reduce:transition-none ${circleStyles[state]}`}>
                {icon}
            </span>
            <span className="bg-paper lg:px-2">
                <span className="block text-xl font-medium tracking-tight">{name}</span>
                <span className="block">{detail}</span>
            </span>
        </span>
    );
}

export default function Roadmap({ steps, completed, baseHref, goal }: Props) {
    const isFinished = completed >= steps.length;

    return (
        <div className="relative lg:h-184">
            <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 hidden h-full w-full overflow-visible lg:block"
            >
                {steps.map((step, index) => (
                    <path
                        key={step.id}
                        d={getSegment(index)}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeDasharray={index < completed ? undefined : "3 9"}
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                    />
                ))}
            </svg>

            <ol className="flex flex-col gap-8 lg:block">
                {[...steps, null].map((step, index) => {
                    const [x, y] = positions[index];

                    return (
                        <li
                            key={step?.id ?? "goal"}
                            style={{ left: `${x}%`, top: `${y}%` }}
                            className="lg:absolute lg:w-60 lg:-translate-x-1/2 lg:-translate-y-12"
                        >
                            {step === null ? (
                                <RoadmapNode
                                    state={isFinished ? "done" : "locked"}
                                    icon={isFinished ? "!" : "?"}
                                    name={isFinished ? goal : "Titre du cours"}
                                    detail={isFinished ? "Titre du cours" : "À découvrir"}
                                />
                            ) : index > completed ? (
                                <RoadmapNode
                                    state="locked"
                                    icon="?"
                                    name={`Étape ${index + 1}`}
                                    detail="Verrouillée"
                                />
                            ) : (
                                <Link
                                    href={`${baseHref}/${step.id}`}
                                    className="group block rounded-lg outline-offset-4 focus-visible:outline-2"
                                >
                                    <RoadmapNode
                                        state={index < completed ? "done" : "open"}
                                        icon={step.icon}
                                        name={step.name}
                                        detail={step.role}
                                    />
                                </Link>
                            )}
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}
