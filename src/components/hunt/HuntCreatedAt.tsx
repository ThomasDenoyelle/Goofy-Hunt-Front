interface HuntCreatedAtProps {
    createdAt?: string | null;
}

export default function HuntCreatedAt({ createdAt }: HuntCreatedAtProps) {
    if (!createdAt) return null;

    const date = new Date(createdAt);
    if (Number.isNaN(date.getTime())) return null;

    return (
        <p className="flex items-center gap-1 text-xs text-base-content/60">
            <i className="fa-regular fa-calendar"></i>
            Créée le{" "}
            <time dateTime={createdAt}>
                {date.toLocaleDateString("fr-FR", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                })}
            </time>
        </p>
    );
}
