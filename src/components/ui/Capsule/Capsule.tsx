import clsx from "clsx";
import React from "react";

type CapsuleVariant = "primary" | "warning" | "danger" | "secondary" | "success" | "info" | "light" | "dark";

interface CapsuleProps {
    variant?: CapsuleVariant;
    children: React.ReactNode;
    className?: string;
}

const CAPSULE_CLASSES: Record<CapsuleVariant, string> = {
    primary: "text-indigo-600 border-indigo-600",
    secondary: "text-gray-800 border-gray-400",
    success: "text-green-600 border-green-600",
    danger: "text-red-600 border-red-600",
    warning: "text-yellow-600 border-yellow-600",
    info: "text-blue-600 border-blue-600",
    light: "text-gray-700 border-gray-200",
    dark: "text-gray-900 border-gray-900",
};

export const Capsule = ({ variant = "primary", children, className }: CapsuleProps) => {
    return (
        <span
            className={clsx(
                "inline-block px-3 py-1 rounded-full border text-sm font-medium",
                CAPSULE_CLASSES[variant],
                className
            )}
        >
      {children}
    </span>
    );
};
