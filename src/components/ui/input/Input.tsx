import React, {forwardRef, useId, useState, ChangeEvent, InputHTMLAttributes} from "react";
import { X, Eye, EyeOff } from "lucide-react";

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "prefix" | "suffix"> {
    label?: string;
    description?: string;
    error?: string;
    size?: "sm" | "md" | "lg";
    variant?: "outline" | "solid" | "ghost";
    prefix?: React.ReactNode;
    suffix?: React.ReactNode;
    clearable?: boolean;
    showPasswordToggle?: boolean;
    onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
}

const SIZE_CLASSES: Record<NonNullable<InputProps["size"]>, string> = {
    sm: "px-2 py-1 text-sm rounded-md",
    md: "px-3 py-2 text-base rounded-lg",
    lg: "px-4 py-3 text-lg rounded-xl",
};

const VARIANT_CLASSES: Record<NonNullable<InputProps["variant"]>, string> = {
    outline:
        "bg-white border shadow-sm focus:ring-2 focus:ring-offset-1 focus:ring-indigo-500 border-gray-300",
    solid: "bg-gray-100 border-0 focus:ring-2 focus:ring-indigo-500",
    ghost: "bg-transparent border-0 focus:ring-0",
};

const baseContainer =
    "w-full flex items-center gap-2 border transition-shadow duration-150 relative";

export const Input = forwardRef<HTMLInputElement, InputProps>((props, ref) => {
    const {
        id,
        label,
        description,
        error,
        className = "",
        size = "md",
        variant = "outline",
        prefix,
        suffix,
        clearable = false,
        type = "text",
        showPasswordToggle = false,
        value,
        onChange,
        name,
        disabled = false,
        placeholder,
        ...rest
    } = props;

    const autoId = useId();
    const inputId = id || `custom-input-${autoId}`;
    const descrId = description ? `${inputId}-desc` : undefined;
    const errId = error ? `${inputId}-err` : undefined;
    const [internalValue, setInternalValue] = useState<string>(value?.toString() ?? "");
    const controlled = value !== undefined;
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (!controlled) setInternalValue(e.target.value);
        if (onChange) onChange(e);
    };

    const clear = () => {
        if (!controlled) setInternalValue("");
        if (onChange) onChange({ target: { value: "" } } as ChangeEvent<HTMLInputElement>);
    };

    const computedValue = controlled ? value : internalValue;

    const inputType =
        showPasswordToggle && type === "password"
            ? isPasswordVisible
                ? "text"
                : "password"
            : type;

    return (
        <div className={`w-full ${className}`}>
            {label && (
                <label htmlFor={inputId} className="block text-sm font-medium text-gray-700 mb-1">
                    {label}{rest.required? " *": ""}
                </label>
            )}

            <div
                className={`${baseContainer} ${VARIANT_CLASSES[variant]} ${
                    error ? "border-red-400 shadow-red-50" : ""
                } ${SIZE_CLASSES[size]}`}
            >
                {prefix && <div className="flex items-center pl-1">{prefix}</div>}

                <input
                    ref={ref}
                    id={inputId}
                    name={name}
                    type={inputType}
                    value={computedValue}
                    onChange={handleChange}
                    disabled={disabled}
                    placeholder={placeholder}
                    aria-describedby={`${descrId ?? ""} ${errId ?? ""}`.trim() || undefined}
                    aria-invalid={!!error}
                    className="flex-1 bg-transparent outline-none placeholder-gray-400 disabled:opacity-60"
                    {...rest}
                />

                <div className="flex items-center gap-1 pr-1">
                    {clearable && computedValue && (
                        <button
                            type="button"
                            onClick={clear}
                            aria-label="Clear input"
                            className="p-1 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-1 focus:ring-indigo-400"
                        >
                            <X size={16} />
                        </button>
                    )}

                    {showPasswordToggle && type === "password" && (
                        <button
                            type="button"
                            onClick={() => setIsPasswordVisible((s) => !s)}
                            aria-label={isPasswordVisible ? "Hide password" : "Show password"}
                            className="p-1 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-1 focus:ring-indigo-400"
                        >
                            {isPasswordVisible ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                    )}

                    {suffix && <div className="flex items-center">{suffix}</div>}
                </div>
            </div>

            {description && !error && (
                <p id={descrId} className="mt-1 text-xs text-gray-500">
                    {description}
                </p>
            )}

            {error && (
                <p id={errId} className="mt-1 text-xs text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
});