import type { Metadata } from "next";
import Link from "next/link";
import { courses } from "@/content/courses";
import CourseQuestions from "./_components/CourseQuestions";

export const metadata: Metadata = {
    title: "Cours | Re.Learn",
};

// Le reste du cours (titre, réponse, étapes) n'est pas envoyé au navigateur.
const questions = courses.map(({ id, question, topic }) => ({
    href: `/course/${id}`,
    question,
    topic,
}));

export default function CoursePage() {
    return (
        <main
            className="flex flex-1 flex-col gap-16 bg-paper px-6 py-8 font-sans text-ink
                       sm:px-12 sm:py-10"
        >
            <Link
                href="/"
                className="self-start rounded-sm text-lg font-medium outline-offset-8 focus-visible:outline-2"
            >
                Re.Learn
            </Link>

            <CourseQuestions courses={questions} />
        </main>
    );
}
