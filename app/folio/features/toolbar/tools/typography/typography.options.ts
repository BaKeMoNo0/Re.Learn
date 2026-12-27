import type { TypographyStyle } from "../../../appearance/appearance.types";
import type { SelectOption } from "../../fields/SelectField";

type Options<K extends keyof TypographyStyle> = readonly SelectOption<TypographyStyle[K]>[];

export const fontFamilyOptions: Options<"fontFamily"> = [
    { value: "Arial", label: "Arial" },
    { value: "Georgia", label: "Georgia" },
    { value: "Verdana", label: "Verdana" },
    { value: "Times New Roman", label: "Times New Roman" },
    { value: "Courier New", label: "Courier New" },
];

export const fontWeightOptions: Options<"fontWeight"> = [
    { value: 300, label: "Light" },
    { value: 400, label: "Normal" },
    { value: 500, label: "Medium" },
    { value: 600, label: "Semi-bold" },
    { value: 700, label: "Bold" },
    { value: 900, label: "Black" },
];

export const textAlignOptions: Options<"textAlign"> = [
    { value: "left", label: "Gauche" },
    { value: "center", label: "Centré" },
    { value: "right", label: "Droite" },
    { value: "justify", label: "Justifié" },
];

export const decorationLineOptions: Options<"textDecorationLine"> = [
    { value: "none", label: "Aucune" },
    { value: "underline", label: "Souligné" },
    { value: "overline", label: "Au-dessus" },
    { value: "line-through", label: "Barré" },
];

export const decorationStyleOptions: Options<"textDecorationStyle"> = [
    { value: "solid", label: "Continu" },
    { value: "double", label: "Double" },
    { value: "dotted", label: "Pointillé" },
    { value: "dashed", label: "Tirets" },
    { value: "wavy", label: "Ondulé" },
];
