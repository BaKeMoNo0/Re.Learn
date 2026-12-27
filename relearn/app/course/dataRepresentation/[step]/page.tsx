import { notFound } from "next/navigation";
import { Suspense } from "react";
import MachineLesson from "../MachineLesson";
import { steps } from "../steps";

type Props = PageProps<"/course/dataRepresentation/[step]">;

export function generateStaticParams() {
    return steps.map(({ id }) => ({ step: id }));
}

async function Lesson({ params }: Props) {
    const { step } = await params;
    const index = steps.findIndex(({ id }) => id === step);

    if (index === -1) notFound();

    return <MachineLesson index={index} />;
}

export default function StepPage(props: Props) {
    // Next demande un Suspense autour de params pour que la navigation reste immédiate.
    return (
        <Suspense fallback={<main className="flex-1 bg-paper" />}>
            <Lesson {...props} />
        </Suspense>
    );
}
