import { courses } from "@/content/courses";
import Folio from "./Folio";

// Le reste des cours n'est pas envoyé au navigateur : Folio n'a besoin que de leurs étapes.
const outlines = courses.map(({ id, question, steps }) => ({
    id,
    question,
    steps: steps.map(({ id, name }) => ({ id, name })),
}));

export default function FolioPage() {
    return <Folio courses={outlines} />;
}
