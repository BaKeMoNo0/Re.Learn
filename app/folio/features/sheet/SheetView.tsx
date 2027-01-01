import type { Appearance } from "../appearance/appearance.types";
import { getTextStyle } from "../appearance/appearance.utils";
import type { Page } from "../pages/page.types";
import { getSheetStyle } from "./sheet.utils";

type Props = {
    page: Pick<Page, "content" | "format">;
    appearance: Appearance;
};

/** Feuille en lecture seule. Elle reçoit la page sans savoir où elle est enregistrée. */
export default function SheetView({ page, appearance }: Props) {
    return (
        <div
            style={getSheetStyle(page.format, appearance)}
            className="box-border overflow-hidden border border-dashed shadow-sm"
        >
            <p
                style={getTextStyle(appearance.typography)}
                className="h-full overflow-hidden whitespace-pre-wrap wrap-break-word"
            >
                {page.content}
            </p>
        </div>
    );
}
