interface LoadingProps
{
    text: string;
}

export default function Loading({ text } : LoadingProps) {
    return (
        <main className="flex flex-1 flex-col items-center justify-center gap-3">
            <span className="loading loading-spinner loading-lg text-secondary"></span>

            <p className="text-base-content/70">
                { text }
            </p>
        </main>
    )
}