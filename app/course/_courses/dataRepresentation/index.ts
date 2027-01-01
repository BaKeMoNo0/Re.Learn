import type { ActivityId, StepId } from "@/content/dataRepresentation/steps";
import type { CourseVisuals } from "../courseVisuals.types";
import BinaryCards from "./activities/BinaryCards";
import BinaryGrid from "./activities/BinaryGrid";
import PunchCards from "./activities/PunchCards";
import { icons } from "./icons";

export const dataRepresentationVisuals: CourseVisuals<StepId, ActivityId> = {
    icons,
    activities: {
        punchCards: PunchCards,
        binaryCards: BinaryCards,
        binaryGrid: BinaryGrid,
    },
};
