import { useState, useEffect, useCallback } from "react";
import axios, { AxiosError } from "axios";
import {useToast} from "./toastContext";
import qs from "qs";

interface UseRequestResult<T> {
    data: T | null;
    pending: boolean;
    refetch: () => void;
}

export const useRequest = <T>(
    url: string,
    filter?: Record<string, any>,
    initialData: T | null = null
): UseRequestResult<T> => {
    const [data, setData] = useState<T | null>(initialData);
    const [pending, setPending] = useState(false);
    const { add } = useToast();

    const fetchData = useCallback(() => {
        setPending(true);

        axios
            .get<T>(url, {
                params: filter,
                paramsSerializer: (params) =>
                    qs.stringify(params, { arrayFormat: "indices", allowDots: true }),
            })
            .then((response) => {
                setData(response.data);
            })
            .catch((e: unknown) => {
                const message = axios.isAxiosError(e)
                    ? e.response?.data.error ?? e.message
                    : "Unknown error";

                add({ text: message, type: "error" });
            })
            .finally(() => {
                setPending(false);
            });
    }, [url, JSON.stringify(filter)]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    return { data, pending, refetch: fetchData };
};