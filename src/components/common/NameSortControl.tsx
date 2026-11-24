import type { SortDirection } from "../../types/hunt";

interface NameSortControlProps {
    direction: SortDirection;
    onChange: (direction: SortDirection) => void;
}

export default function NameSortControl({ direction, onChange }: NameSortControlProps) {
    const isAscending = direction === "asc";

    return (
        <div className="flex shrink-0 items-center gap-2">
            <span className="shrink-0 text-xs font-bold text-black/60">
                Trier par nom
            </span>

            <button
                type="button"
                className="btn btn-sm shrink-0 gap-2 rounded-[10px] border-2 border-black bg-cream-custom font-sans text-sm font-semibold tracking-wide text-black hover:bg-cream-custom"
                onClick={() => onChange(isAscending ? "desc" : "asc")}
                aria-label={isAscending ? "Ordre croissant" : "Ordre décroissant"}
                title={isAscending ? "Croissant" : "Décroissant"}
            >
                <i className={`fa-solid ${isAscending ? "fa-arrow-down-a-z" : "fa-arrow-down-z-a"}`} />
                {isAscending ? "A → Z" : "Z → A"}
            </button>
        </div>
    );
}
