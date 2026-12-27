
import Image from "next/image";
import type { TimelineEvent } from "./TimelineEvent";
import { Arrow } from "../utils/Arrow";

type Props = {
    events: TimelineEvent[];
    selectedEventId: string | null;
    onSelect: (id: string) => void;
};


export default function TimelineOverview({
    events,
    selectedEventId,
    onSelect
}: Props) {


    return (
        <div className="w-full overflow-x-auto rounded-2xl border border-[#d5d0ed] bg-[#faf9ff] px-6 py-6">
            <div className="relative w-max min-w-full pb-1">

                {/* Arrow */}
                <Arrow
                    direction="right"
                    strokeWidth={3}
                    className="absolute left-0 right-0 top-46 z-0 h-4 w-full text-[#7772a5]"
                />

                <div className="relative z-10 flex gap-6">
                    {events.map((event) => {
                        const isSelected = event.id === selectedEventId;

                        return (
                            <button
                                key={event.id}
                                type="button"
                                onClick={() => onSelect(event.id)}
                                aria-pressed={isSelected}
                                className="group flex w-65 shrink-0 flex-col items-center text-left"
                            >
                                {/* Carte de l'événement */}
                                <div
                                    className={`
                                        flex h-36 w-full items-center gap-3
                                        rounded-xl border-2 p-3
                                        transition-all duration-200
                                        ${isSelected
                                            ? "border-[#6255c7] bg-white shadow-md shadow-[#6255c7]/15"
                                            : "border-[#d9d5e8] bg-white hover:border-[#aaa2d5] hover:shadow-sm"
                                        }
                                    `}
                                >
                                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                                        <span
                                            className={`
                                                w-fit rounded-md px-2 py-1
                                                text-sm font-bold text-white
                                                ${isSelected
                                                    ? "bg-[#6255c7]"
                                                    : "bg-[#77738e]"
                                                }
                                            `}
                                        >
                                            {event.date}
                                        </span>

                                        <h3 className="font-bold text-[#292638]">
                                            {event.title}
                                        </h3>

                                        <p className="line-clamp-2 text-sm text-[#686579]">
                                            {event.description}
                                        </p>
                                    </div>

                                    {event.image && (
                                        <Image
                                            src={event.image}
                                            loading="eager"
                                            alt=""
                                            width={88}
                                            height={88}
                                            className="h-22 w-22 shrink-0 rounded-lg object-cover"
                                        />
                                    )}
                                </div>

                                {/* Liaison entre la carte et la frise */}
                                <div
                                    className={`
                                        h-10 w-0.5
                                        ${isSelected
                                            ? "bg-[#6255c7]"
                                            : "bg-[#b8b3cc]"
                                        }
                                    `}
                                />

                                {/* Point sur la frise */}
                                <div
                                    className={`
                                        h-4 w-4 rounded-full border-[3px]
                                        transition-all duration-200
                                        ${isSelected
                                            ? "scale-125 border-[#6255c7] bg-[#6255c7]"
                                            : "border-[#77738e] bg-[#faf9ff] group-hover:border-[#6255c7]"
                                        }
                                    `}
                                />
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
