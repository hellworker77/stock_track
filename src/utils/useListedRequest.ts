import {PagedData} from "../@types/PagedData";
import {useCallback, useEffect, useState} from "react";
import axios, {AxiosError} from 'axios';
import {useToast} from "./toastContext";
import qs from "qs";

interface useListedRequestResult<T> extends Pick<PagedData<T>, "hasNextPage" | "items">{
    pending: boolean;

    refetch: () => void;

    fetchNextPage: () => void;

    /** ⚠ UNSAFE: Fetches all pages without pagination. May overload the API. */
    unsafeFetchAll: () => Promise<void>;
}

export const useListedRequest = <T>(
    url: string,
    pageSize: number = 10,
    initialPageIndex: number = 0,
    filter?: Filter,
): useListedRequestResult<T> => {
    const [responseData, setResponseData] = useState<T[]>([]);
    const [pending, setPending] = useState(false);
    const [pageIndex, setPageIndex] = useState<number>(initialPageIndex);
    const [hasNextPage, setHasNextPage] = useState<boolean>(false);
    const {add} = useToast();
    
    const fetchData = useCallback((page: number, append: boolean = false)=> {
        setPending(true);

        axios
            .get<PagedData<T>>(url, {
                params: {pageIndex: page, pageSize, ...filter},
                paramsSerializer: (params) => qs.stringify(params, {arrayFormat: "comma"})
            })
            .then((response) => {
                if (append && responseData) {
                    setResponseData([...responseData, ...response.data.items]);
                } else {
                    setResponseData(response.data.items);
                }

                setHasNextPage(response.data.hasNextPage);
            })
            .catch((error: AxiosError) => {
                add({text: error.message, type: 'error'});
            })
            .finally(() => {
                setPending(false);
            })
    }, [url, pageSize, responseData, JSON.stringify(filter)]);

    const refetch = useCallback(() => {
        setPageIndex(0);
        fetchData(0);
    }, [fetchData]);

    const fetchNextPage = useCallback(() => {
        if(responseData.length === 0) return;

        const nextPage = pageIndex + 1;

        if(!hasNextPage) return;

        setPageIndex(nextPage);

        fetchData(nextPage, true);
    }, [fetchData, pageIndex, pageSize, responseData])

    /** ⚠ UNSAFE: Fetches all pages without pagination. May overload the API. */
    /** ⚠ UNSAFE METHOD — loads all pages into memory */
    const unsafeFetchAll = useCallback(async () => {
        setPending(true);
        const allItems: T[] = [];
        let currentPage = initialPageIndex;
        let hasMore = true;

        try{
            while (hasMore) {
                const response = await axios.get<PagedData<T>>(url, {
                    params: {pageIndex: currentPage, pageSize}
                })

                allItems.push(...response.data.items)
                hasMore = response.data.hasNextPage;
                currentPage += 1;
            }
            setResponseData(allItems);
        } catch (e) {
            const message = axios.isAxiosError(e)
                ? e.response?.data.error ?? e.message
                : "Unknown error";

            add({ text: message, type: "error" });
        }finally {
            setPending(false);
            setPageIndex(currentPage);
        }

    }, [url, pageSize, initialPageIndex])

    useEffect(() => {
        fetchData(pageIndex);
    }, [url, pageIndex, JSON.stringify(filter)]);

    return {
        items: responseData,
        unsafeFetchAll,
        pending,
        refetch,
        fetchNextPage,
        hasNextPage
    };
}