import React, {useMemo, useState} from "react";
import isEqual from "lodash.isequal";

export type Option<T> = {
    label: string;
    value: T;
};

interface BaseSelectProps<T> {
    options: Option<T>[];
    placeholder?: string;
    multiple?: boolean;
    label?: string;
}

interface SingleSelectProps<T> extends BaseSelectProps<T> {
    multiple?: false;
    value?: T;
    onChange: (value: T) => void;
}

interface MultiSelectProps<T> extends BaseSelectProps<T> {
    multiple: true;
    value?: T[];
    onChange: (value: T[]) => void;
}

type SelectProps<T> = SingleSelectProps<T> | MultiSelectProps<T>;

export const Select = <T, >({
                                options,
                                onChange,
                                value,
                                label,
                                placeholder = "Выберите значение",
                                multiple = false
                            }: SelectProps<T>) => {
    const [open, setOpen] = useState(false);

    const optionsWithId: ({ id: string } & Option<T>)[] = useMemo(() => {
        return options.map(o => ({
            ...o,
            id: crypto.randomUUID()
        }));
    }, [options]);

    if (!multiple) {
        const selectedId =
            optionsWithId.find(o => isEqual(o.value, value as T))?.id ?? "";

        const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
            const selected = optionsWithId.find(o => o.id === event.target.value);
            if (selected) {
                (onChange as (value: T) => void)(selected.value);
            }
        };

        return (
            <div className="relative w-full">
                {label && (
                    <label className="block mb-1 text-sm text-gray-700">
                        {label}
                    </label>
                )}
                <select
                    className="w-full appearance-none bg-white border border-gray-300 text-sm text-gray-700 py-2 pl-3 pr-10 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    value={selectedId}
                    onChange={handleChange}
                >
                    <option disabled value="">
                        {placeholder}
                    </option>
                    {optionsWithId.map(option => (
                        <option key={option.id} value={option.id}>
                            {option.label}
                        </option>
                    ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                    <svg
                        className="h-4 w-4 text-gray-500"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                    >
                        <path
                            fillRule="evenodd"
                            d="M5.23 7.21a.75.75 0 011.06.02L10 10.939l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.25a.75.75 0 01-1.06 0L5.21 8.27a.75.75 0 01.02-1.06z"
                            clipRule="evenodd"
                        />
                    </svg>
                </div>
            </div>
        );
    }

    const vals = (value as T[] | undefined) ?? [];
    const selectedOptions = optionsWithId.filter(o =>
        vals.some(v => isEqual(o.value, v))
    );

    const toggleOption = (opt: Option<T>) => {
        const exists = vals.some(v => isEqual(v, opt.value));
        const newValue = exists
            ? vals.filter(v => !isEqual(v, opt.value))
            : [...vals, opt.value];
        (onChange as (value: T[]) => void)(newValue);
    };

    const removeOption = (opt: Option<T>) => {
        (onChange as (value: T[]) => void)(
            vals.filter(v => !isEqual(v, opt.value))
        );
    };

    return (
        <div className="relative w-full">
            {label && (
                <label className="block mb-1 text-sm text-gray-700">
                    {label}
                </label>
            )}
            <div
                className="min-h-[2.5rem] w-full flex flex-wrap gap-1 items-center bg-white border border-gray-300 text-sm text-gray-700 py-1 px-2 rounded-md shadow-sm focus-within:ring-2 focus-within:ring-blue-500 cursor-pointer"
                onClick={() => setOpen(o => !o)}
            >
                {selectedOptions.length === 0 && (
                    <span className="text-gray-400">{placeholder}</span>
                )}
                {selectedOptions.map(opt => (
                    <span
                        key={opt.id}
                        className="flex items-center gap-1 bg-gray-200 text-gray-800 px-2 py-0.5 rounded-full"
                    >
                        {opt.label}
                        <button
                            type="button"
                            onClick={e => {
                                e.stopPropagation();
                                removeOption(opt);
                            }}
                            className="text-gray-500 hover:text-gray-700"
                        >
                            ×
                        </button>
                    </span>
                ))}
            </div>

            {open && (
                <div
                    className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto">
                    {optionsWithId.map(opt => {
                        const active = vals.some(v => isEqual(v, opt.value));
                        return (
                            <div
                                key={opt.id}
                                className={`px-3 py-2 cursor-pointer hover:bg-gray-100 ${
                                    active ? "bg-blue-50" : ""
                                }`}
                                onClick={() => toggleOption(opt)}
                            >
                                {opt.label}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};
