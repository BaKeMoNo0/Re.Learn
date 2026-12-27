import { Arrow } from "../utils/Arrow";

type Props = {
    currentIndex: number;
    totalEvents: number;
    onPrevious: () => void;
    onNext: () => void;
    onBack?: () => void;
};

export default function TimelineNavigation({
    currentIndex,
    totalEvents,
    onPrevious,
    onNext,
    onBack,
}: Props) {
    const hasPrevious = currentIndex > 0;
    const hasNext = currentIndex < totalEvents - 1;

    return (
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
    );
}
