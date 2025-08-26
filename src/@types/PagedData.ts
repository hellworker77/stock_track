export interface PagedData<T> {
    items: T[];

    currentPage: number;

    totalPages: number;

    totalCount: number;

    hasNextPage: boolean;

    hasPreviousPage: boolean;
}