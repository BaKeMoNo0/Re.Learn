import type { StaticImageData } from "next/image";

export type TimelinePanel = {
    id: string;
    date?: string;
    place?: string;
    title: string;
    description: string;
    image?: StaticImageData;
    imageAlt?: string;
    speech?: string;
};


export type TimelineEvent = {
    id: string;
    date: string;
    title: string;
    description: string;
    image?: string;

    details?: {
        title?: string;
        introduction?: string;
        sections?: {
            title?: string;
            text: string;
            image?: string;
        }[];
        
        takeaway?: string;
        panels?: TimelinePanel[];
        closingNote?: string;
    };

    links?: string[];
};
