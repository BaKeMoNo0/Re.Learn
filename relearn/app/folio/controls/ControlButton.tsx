import type { ComponentProps } from "react";

export default function ControlButton({ className = "", ...props }: ComponentProps<"button">) {
    return (
        <button
            type="button"
            className={`flex h-11 w-11 items-center justify-center rounded-xl border border-[#d5d5b5] bg-[#ffffe3] shadow-lg hover:bg-[#eeeed7] ${className}`}
            {...props}
        />
    );
}
