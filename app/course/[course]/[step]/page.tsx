import { notFound } from "next/navigation";
import { Suspense } from "react";
import { courses, findCourse } from "@/content/courses";
import CourseStep from "../../_components/CourseStep";
import MangaPage from "../../_components/manga/MangaPage";
import { readPublishedFiles } from "../../_components/pages/publishedFiles";
import { findUnusedFiles, getPublishedPages } from "../../_components/pages/published.utils";
import StepIcon from "../../_components/StepIcon";
import { courseVisuals } from "../../_courses";

type Props = PageProps<"/course/[course]/[step]">;

export function generateStaticParams() {
    // Ici plutôt que dans la page, pour ne prévenir qu'une fois par build et non à chaque étape.
    courses.forEach((course) =>
        findUnusedFiles(readPublishedFiles(course.id), course).forEach((problem) =>
            console.warn(`Fiche ignorée dans content/${course.id}/pages/${problem}`)
        )
    );

    return courses.flatMap((course) =>
        course.steps.map((step) => ({ course: course.id, step: step.id }))
    );
}

async function Step({ params }: Props) {
    const { course: courseId, step: stepId } = await params;
    const course = findCourse(courseId);
    const index = course?.steps.findIndex(({ id }) => id === stepId) ?? -1;

    if (!course || index === -1) notFound();

    const { icons, activities } = courseVisuals[course.id];
    const { id, name, date, finding, rows } = course.steps[index];

    return (
        <CourseStep
            courseId={course.id}
            stepId={id}
            index={index}
            isLast={index === course.steps.length - 1}
            name={name}
            date={date}
            finding={finding}
            publishedSheets={getPublishedPages(readPublishedFiles(course.id), { courseId: course.id, stepId: id })}
            icon={<StepIcon className="size-28 sm:size-36">{icons[id]}</StepIcon>}
        >
            <MangaPage rows={rows} activities={activities} />
        </CourseStep>
    );
}

export default function StepPage(props: Props) {
    // Next demande un Suspense autour de params pour que la navigation reste immédiate.
    return (
        <Suspense fallback={<main className="flex-1 bg-paper" />}>
            <Step {...props} />
        </Suspense>
    );
}
