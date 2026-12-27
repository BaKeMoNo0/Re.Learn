import Image from "next/image";
import type { TimelineEvent } from "../../timeline/TimelineEvent";

type Props = {
    event: TimelineEvent;
};

/** Présentation utilisée par les événements sans mise en page dédiée. */
export default function DefaultStory({ event }: Props) {
    return (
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
    );
}
