import qs, { ParsedQs } from "qs";
import {useLocation, useNavigate} from "react-router-dom";
import {useMemo} from "react";

export type UseQueryResult = {
    params: ParsedQs;
    setParam: (key: string, value: ParsedQs[string]) => void;
}

export const useQuery = (): UseQueryResult => {
    const location = useLocation();
    const navigate = useNavigate();

    return useMemo(() => {
        const params = qs.parse(location.search, { ignoreQueryPrefix: true });

        const setParam = (key: string, value: ParsedQs[string]) => {
            const updatedParams = { ...params, [key]: value };
            const newSearch = qs.stringify(updatedParams, { addQueryPrefix: true });

            if (location.search !== newSearch) {
                navigate({ pathname: location.pathname, search: newSearch }, { replace: false });
            }
        };

        return{
            params,
            setParam,
        }
    }, [location, navigate]);
}