export type SelectOption<T extends string | number> = {
    value: T;
    label: string;
};

type Props<T extends string | number> = {
    label: string;
    value: T;
    options: readonly SelectOption<T>[];
    enabled: boolean;
    onChange: (value: T) => void;
};

/** N'affiche rien si la propriété n'est pas modifiable. */
export default function SelectField<T extends string | number>({
    label,
    value,
    options,
    enabled,
    onChange,
}: Props<T>) {
    if (!enabled) return null;

    return (
        <label className="flex flex-col gap-1">
            <span className="text-sm">{label}</span>

            <select
                value={value}
                onChange={(event) => {
                    // Le DOM ne renvoie que du texte : on retrouve la valeur typée.
                    const option = options.find(
                        (item) => String(item.value) === event.target.value
                    );

                    if (option) onChange(option.value);
                }}
                className="rounded border border-[#a7a78a] bg-[#ffffe3] p-2"
            >
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </label>
    );
}
