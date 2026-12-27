import type { ComponentType } from "react";
import type { TimelineEvent } from "../../timeline/TimelineEvent";

import AbacusStory from "./abacus/AbacusStory";

/**
 * Mises en page dédiées, par identifiant d'événement.
 * Les autres événements utilisent DefaultStory.
 */
export const eventStories: Partial<Record<string, ComponentType<{ event: TimelineEvent }>>> = {
    abaque: AbacusStory,
};
