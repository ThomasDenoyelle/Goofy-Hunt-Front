import { apiFetch } from "./api";

interface ApiPlatformView {
    next?: string;
    last?: string;
    "hydra:next"?: string;
    "hydra:last"?: string;
}

export interface ApiPlatformCollection<T> {
    member?: T[];
    "hydra:member"?: T[];
    totalItems?: number;
    "hydra:totalItems"?: number;
    view?: ApiPlatformView;
    "hydra:view"?: ApiPlatformView;
}

export interface PaginatedResult<T> {
    items: T[];
    totalItems: number;
    totalPages: number;
}

export async function fetchPage<T>(
    endpoint: string,
    params: URLSearchParams,
    token?: string
): Promise<PaginatedResult<T>> {
    const query = params.toString();

    const data = await apiFetch<ApiPlatformCollection<T>>(
        `${endpoint}${query ? `?${query}` : ""}`,
        {},
        token
    );

    const items = data.member ?? data["hydra:member"] ?? [];
    const totalItems =
        data.totalItems ?? data["hydra:totalItems"] ?? items.length;

    const view = data.view ?? data["hydra:view"];
    const last = view?.last ?? view?.["hydra:last"];
    const lastPage = last
        ? Number(new URLSearchParams(last.split("?")[1] ?? "").get("page"))
        : 1;

    return {
        items,
        totalItems,
        totalPages: lastPage || 1,
    };
}

const MAX_PAGES = 100;

export async function fetchAllPages<T>(
    endpoint: string,
    token?: string
): Promise<T[]> {
    const items: T[] = [];
    let nextEndpoint: string | undefined = endpoint;
    let pageCount = 0;

    while (nextEndpoint && pageCount < MAX_PAGES) {
        const data: ApiPlatformCollection<T> = await apiFetch<
            ApiPlatformCollection<T>
        >(nextEndpoint, {}, token);

        items.push(...(data.member ?? data["hydra:member"] ?? []));

        const view = data.view ?? data["hydra:view"];
        const next = view?.next ?? view?.["hydra:next"];

        nextEndpoint = next
            ? next.replace(/^https?:\/\/[^/]+/, "").replace(/^\/api/, "")
            : undefined;

        pageCount++;
    }

    return items;
}

export function paginateLocally<T>(
    items: T[],
    page: number,
    itemsPerPage: number
): PaginatedResult<T> {
    const totalPages = Math.max(1, Math.ceil(items.length / itemsPerPage));
    const currentPage = Math.min(Math.max(page, 1), totalPages);

    return {
        items: items.slice(
            (currentPage - 1) * itemsPerPage,
            currentPage * itemsPerPage
        ),
        totalItems: items.length,
        totalPages,
    };
}
