import type { Metadata } from "next";
import Link from "next/link";
import CourseQuestions from "./_components/CourseQuestions";
import { courses } from "./courses";

export const metadata: Metadata = {
    title: "Cours | Re.Learn",
};

export default function CoursePage() {
    return (
        <main
            className="flex flex-1 flex-col justify-between gap-16 bg-paper px-6 py-8 font-sans text-ink
                       sm:px-12 sm:py-10"
        >
            <Link
                href="/"
                className="self-start rounded-sm text-lg font-medium outline-offset-8 focus-visible:outline-2"
            >
                Re.Learn
            </Link>

            <CourseQuestions courses={courses} />
        </main>
    );
}
