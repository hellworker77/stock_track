import clsx from "clsx";

interface SpinnerProps {
    size?: "sm" | "md" | "lg";
    className?: string;
}

export const Spinner = ({ size = "md", className }: SpinnerProps) => {
    const sizeClasses = {
        sm: "h-4 w-4 border-2",
        md: "h-6 w-6 border-2",
        lg: "h-10 w-10 border-4",
    };

    return (
        <div
            className={clsx(
                "animate-spin rounded-full border-gray-300 border-t-transparent",
                sizeClasses[size],
                className
            )}
        />
    );
};