import type { NumericCapability } from "../../appearance/appearance.types";

type Props = {
    label: string;
    value: number;
    unit?: string;
    capability: NumericCapability;
    onChange: (value: number) => void;
};

/** N'affiche rien si la propriété n'est pas modifiable. */
export default function SliderField({ label, value, unit = "", capability, onChange }: Props) {
    if (!capability.enabled) return null;

    return (
        <label className="flex flex-col gap-1">
            <span className="text-sm">
                {label} : {value}{unit}
            </span>

            <input
                type="range"
                min={capability.min}
                max={capability.max}
                step={capability.step}
                value={value}
                onChange={(event) => onChange(Number(event.target.value))}
            />
        </label>
    );
}
