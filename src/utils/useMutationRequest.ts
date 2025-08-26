import { useCallback, useState } from "react";
import axios, { AxiosError, AxiosRequestConfig } from "axios";
import { useToast } from "./toastContext";

type HttpMethod = "POST" | "PUT" | "DELETE";

interface UseMutationRequestResult<TResponse, TRequest> {
    data: TResponse | null;
    pending: boolean;
    execute: (
        requestData?: TRequest,
        options?: { params?: Record<string, any>; path?: (string | number)[] }
    ) => Promise<boolean>;
}

export const useMutationRequest = <TResponse, TRequest>(
    url: string,
    method: HttpMethod
): UseMutationRequestResult<TResponse, TRequest> => {
    const [data, setData] = useState<TResponse | null>(null);
    const [pending, setPending] = useState(false);
    const { add } = useToast();

    const execute = useCallback(
        async (
            requestData?: TRequest,
            options?: { params?: Record<string, any>; path?: (string | number)[] }
        ) => {
            setPending(true);
            setData(null);

            let isSuccess = false;

            try {
                let finalUrl = url;
                if (options?.path && options.path.length > 0) {
                    finalUrl += "/" + options.path.map(encodeURIComponent).join("/");
                }

                const config: AxiosRequestConfig = {
                    url: finalUrl,
                    method,
                    headers: {
                        "Content-Type": "application/json",
                    },
                    params: options?.params,
                };

                if (requestData && method !== "DELETE") {
                    config.data = requestData;
                }

                const response = await axios.request<TResponse>(config);

                setData(response.data);
                isSuccess = true;
            } catch (e) {
                const message = axios.isAxiosError(e)
                    ? e.response?.data.error ?? e.message
                    : "Unknown error";

                add({ text: message, type: "error" });
            } finally {
                setPending(false);
            }

            return isSuccess;
        },
        [url, method, add]
    );

    return { data, pending, execute };
};