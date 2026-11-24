import type { HuntSort, HuntSortField } from "../../types/hunt";

interface HuntSortControlProps {
    sort: HuntSort;
    onChange: (sort: HuntSort) => void;
}

const SORT_OPTIONS: { value: HuntSortField; label: string }[] = [
    { value: "createdAt", label: "Date de création" },
    { value: "rating", label: "Note moyenne" },
    { value: "attempts", label: "Nombre de tentatives" },
];

export default function HuntSortControl({ sort, onChange }: HuntSortControlProps) {
    const isAscending = sort.direction === "asc";

    return (
        <div className="flex shrink-0 items-center gap-2">
            <label htmlFor="hunt-sort" className="shrink-0 text-xs font-bold text-black/60">
                Trier par
            </label>

            <select
                id="hunt-sort"
                className="select select-sm min-w-0 flex-1 rounded-[10px] bg-base-200 text-xs font-bold"
                value={sort.field}
                onChange={(event) =>
                    onChange({ ...sort, field: event.target.value as HuntSortField })
                }
            >
                {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>

            <button
                type="button"
                className="btn btn-sm btn-square shrink-0 rounded-[10px] border-2 border-black bg-cream-custom text-black hover:bg-cream-custom"
                onClick={() =>
                    onChange({ ...sort, direction: isAscending ? "desc" : "asc" })
                }
                aria-label={isAscending ? "Ordre croissant" : "Ordre décroissant"}
                title={isAscending ? "Croissant" : "Décroissant"}
            >
                <i className={`fa-solid ${isAscending ? "fa-arrow-up-short-wide" : "fa-arrow-down-wide-short"}`} />
            </button>
        </div>
    );
}
