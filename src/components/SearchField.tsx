interface SearchInputProps {
    searchQuery: string;
    setSearchQuery: (query: string) => void;
}

export default function SearchField({searchQuery, setSearchQuery}: SearchInputProps) {
    return (
        <div className="input input-bordered mb-5 flex w-full items-center gap-3 rounded-[14px] bg-base-200 shrink-0">
            <i className="fa-solid fa-magnifying-glass text-sm text-[#888]"></i>

            <input
                type="text"
                value={searchQuery}
                onChange={(event) =>
                    setSearchQuery(event.target.value)
                }
                placeholder="Rechercher ..."
                className="grow bg-transparent text-sm outline-none"
            />

            {searchQuery && (
                <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Effacer"
                    className="btn btn-ghost btn-circle btn-xs"
                >
                    <i className="fa-solid fa-xmark"></i>
                </button>
            )}
        </div>
    )
}