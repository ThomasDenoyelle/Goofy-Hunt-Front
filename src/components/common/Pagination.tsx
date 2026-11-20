interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

export default function Pagination({
    currentPage,
    totalPages,
    onPageChange,
}: PaginationProps) {
    if (totalPages <= 1) {
        return null;
    }

    return (
        <nav
            className="mt-4 flex items-center justify-center gap-3"
            aria-label="Pagination"
        >
            <button
                type="button"
                className="btn btn-circle btn-sm border-2 border-black bg-cream-custom text-black hover:bg-cream-custom disabled:opacity-40"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label="Page précédente"
            >
                <i className="fa-solid fa-chevron-left" />
            </button>

            <span className="text-sm font-bold">
                Page {currentPage} / {totalPages}
            </span>

            <button
                type="button"
                className="btn btn-circle btn-sm border-2 border-black bg-cream-custom text-black hover:bg-cream-custom disabled:opacity-40"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                aria-label="Page suivante"
            >
                <i className="fa-solid fa-chevron-right" />
            </button>
        </nav>
    );
}
