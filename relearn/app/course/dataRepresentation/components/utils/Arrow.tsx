interface ArrowProps {
  direction?: "left" | "right";
  strokeWidth?: number;
  className?: string;
}

export function Arrow({
    direction = "right",
    strokeWidth = 2,
    className = "w-5 h-4",
}: ArrowProps) {

  return (
    <span
      className={`inline-flex items-center ${
        direction === "left" ? "rotate-180" : ""
      } ${className}`}
      aria-hidden="true"
    >
        {/* 1. La tige : s'étire sur toute la largeur disponible */}
        <span
            className="flex-1 bg-current"
            style={{ height: `${strokeWidth}px` }}
        />

        {/* 2. La pointe : taille fixe, jamais déformée */}
        <svg
            className="-ml-2 h-full w-auto shrink-0"
            viewBox="0 0 12 16"
            fill="none"
        >
            <path
            d="M4 2L10 8L4 14"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            />
        </svg>
    </span>
  );
}
