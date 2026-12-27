import type { TimelineEvent } from "./TimelineEvent";
import TimelineNavigation from "./TimelineNavigation";

import DefaultStory from "../panels/events/DefaultStory";
import { eventStories } from "../panels/events/eventStories";

type Props = {
    event: TimelineEvent;
    currentIndex: number;
    totalEvents: number;
    onPrevious: () => void;
    onNext: () => void;
    onBack?: () => void;
};

export default function TimelineDetail({ event, ...navigation }: Props) {
    const Story = eventStories[event.id] ?? DefaultStory;

    return (
        <section className="
            w-full overflow-hidden
            rounded-2xl border border-[#d5d0ed]
            bg-[#faf9ff]
        ">
            <TimelineNavigation {...navigation} />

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

            <Story event={event} />
        </section>
    );
}
