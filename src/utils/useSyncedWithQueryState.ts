import { ParsedQs } from "qs";
import {useQuery} from "./useQuery";
import {useEffect, useState} from "react";

export const useSyncedWithQueryState = <T> (
    name: string,
    deserialize: (value: ParsedQs[string]) => T,
    serialize: (value: T) => ParsedQs[string]
) => {
    const {params, setParam} = useQuery();

    const [state, setState] = useState<T>(() => deserialize(params[name]));

    useEffect(() => {
        const parsed = deserialize(params[name]);
        setState((prev) => (parsed !== prev ? parsed : prev));
    }, [params[name]])

    const set = (value: T) => {
        setState(value);
        setParam(name, serialize(value));
    };

    return {
        queryState: state,
        setQueryState: set
    };
}