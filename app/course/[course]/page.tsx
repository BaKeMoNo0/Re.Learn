import { notFound } from "next/navigation";
import { Suspense } from "react";
import { courses, findCourse } from "@/content/courses";
import CourseMap from "../_components/CourseMap";
import StepIcon from "../_components/StepIcon";
import { courseVisuals } from "../_courses";

type Props = PageProps<"/course/[course]">;

export function generateStaticParams() {
    return courses.map(({ id }) => ({ course: id }));
}

async function Course({ params }: Props) {
    const course = findCourse((await params).course);

    if (!course) notFound();

    const { icons } = courseVisuals[course.id];
    const { steps, ...summary } = course;

    return (
        <CourseMap
            course={summary}
            steps={steps.map(({ id, name, role }) => ({
                id,
                name,
                role,
                icon: <StepIcon>{icons[id]}</StepIcon>,
            }))}
        />
    );
}

export default function CoursePage(props: Props) {
    // Next demande un Suspense autour de params pour que la navigation reste immédiate.
    return (
        <Suspense fallback={<main className="flex-1 bg-paper" />}>
            <Course {...props} />
        </Suspense>
    );
}
