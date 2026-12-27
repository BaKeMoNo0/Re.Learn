export default function Zoom({ zoom }: { zoom: number }) {
    const percentage = Math.round(zoom);

    return (
        <div
            className="flex min-w-16 items-center justify-center rounded-full px-3 py-2 text-sm font-medium"
            aria-label={`Zoom : ${percentage} %`}
            title="Pincer sur le pavé tactile ou utiliser Ctrl + molette"
        >
            {percentage} %
        </div>
    );
}
