
import Image from "next/image";
import type { TimelineEvent } from "./TimelineEvent";
import { Arrow } from "../utils/Arrow";

import AbacusStory from "../panels/events/abacus/AbacusStory";
import BinaryGrid from "../../activities/BinaryGrid";

type Props = {
    event: TimelineEvent;
    currentIndex: number;
    totalEvents: number;
    onPrevious: () => void;
    onNext: () => void;
    onBack?: () => void;
};

export default function TimelineDetail({
    event,
    currentIndex,
    totalEvents,
    onPrevious,
    onNext,
    onBack,
}: Props) {
    const hasPrevious = currentIndex > 0;
    const hasNext = currentIndex < totalEvents - 1;

    return (
        <section className="
            w-full overflow-hidden
            rounded-2xl border border-[#d5d0ed]
            bg-[#faf9ff]
        ">

            {/* Navigation */}
            <div className="
                flex items-center justify-between gap-4
                border-b border-[#e5e1f1]
                px-5 py-4
            ">
                <button
                    type="button"
                    onClick={onBack}
                    className="
                        inline-flex items-center gap-2
                        rounded-full border border-[#bdb6df]
                        px-4 py-2 text-sm font-semibold
                        text-[#39345f]
                        transition hover:bg-[#eeeaff]
                    "
                >
                    <Arrow direction="left" className="h-4 w-4" />
                    <span>Retour à la frise</span>
                </button>

                <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-[#55516f]">
                        {currentIndex + 1} / {totalEvents}
                    </span>

                    <button
                        type="button"
                        onClick={onPrevious}
                        disabled={!hasPrevious}
                        aria-label="Événement précédent"
                        className="
                            flex h-10 w-10 items-center justify-center
                            rounded-full border border-[#c9c4df]
                            text-[#6255a5]
                            transition hover:bg-[#eeeaff]
                            disabled:cursor-not-allowed disabled:opacity-30
                        "
                    >
                        <Arrow direction="left" className="h-4 w-4" />
                    </button>

                    <button
                        type="button"
                        onClick={onNext}
                        disabled={!hasNext}
                        aria-label="Événement suivant"
                        className="
                            flex h-10 w-10 items-center justify-center
                            rounded-full bg-[#6255c7]
                            text-white transition hover:bg-[#5144b1]
                            disabled:cursor-not-allowed disabled:opacity-30
                        "
                    >
                        <Arrow direction="right" className="h-4 w-4" />
                    </button>
                </div>
            </div>

            {/* En-tête de l'événement */}
            <header className="ml-10 px-5 pt-7 md:px-8">
                <span className="
                    text-sm font-bold uppercase
                    tracking-wider text-[#6255a5]
                ">
                    {event.date}
                </span>

                <h2 className="
                    mt-2 text-3xl font-bold text-[#242137]
                    md:text-4xl
                ">
                    {event.details?.title ?? event.title}
                </h2>

                <p className="mt-3 max-w-3xl leading-relaxed text-[#686579]">
                    {event.details?.introduction ?? event.description}
                </p>
            </header>

            {/* Contenu de l'événement */}
            {event.id === "abaque" ? (
                <AbacusStory event={event} />
            ) : (
                <div className="flex flex-col gap-6 p-5 md:p-8">

                    {/* Image principale */}
                    {event.image && (
                        <div className="
                            relative flex min-h-75
                            items-center justify-center
                            overflow-hidden rounded-xl bg-[#e7e2f5]
                        ">
                            <Image
                                src={event.image}
                                alt={event.title}
                                width={1200}
                                height={800}
                                className="h-auto max-h-125 w-full object-contain"
                            />
                        </div>
                    )}

                    {/* Sections */}
                    {event.details?.sections?.map((section, index) => (
                        <article
                            key={`${event.id}-section-${index}`}
                            className="rounded-lg bg-white p-5"
                        >
                            {section.title && (
                                <h3 className="mb-2 text-lg font-bold">
                                    {section.title}
                                </h3>
                            )}

                            <p className="leading-relaxed">
                                {section.text}
                            </p>

                            {section.image && (
                                <Image
                                    src={section.image}
                                    alt={section.title ?? event.title}
                                    width={1000}
                                    height={700}
                                    className="mt-4 h-auto max-h-100 w-full object-contain"
                                />
                            )}
                        </article>
                    ))}

                    {/* Conclusion éventuelle */}
                    {event.details?.takeaway && (
                        <p className="
                            rounded-lg bg-[#eeeaff]
                            p-5 leading-relaxed text-[#39345f]
                        ">
                            {event.details.takeaway}
                        </p>
                    )}
                </div>
            )};
        </section>
    );
}
