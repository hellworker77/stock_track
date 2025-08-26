import React, {PropsWithChildren} from "react";
import clsx from "clsx";

export type Coloring = "yellow" | "blue";

interface EditButtonProps extends PropsWithChildren {
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
    color: Coloring;
    title: string;
}

export const EditButton = ({ children, onClick, color, title}: EditButtonProps) => {
    return (
        <div className="block bottom-0 flex justify-end pr-0 pb-0 bg-white z-10">
            <div className="relative group flex items-center gap-2">
                {children}
                <button
                    onClick={onClick}
                    className={clsx(
                        "w-40 h-10 flex items-center justify-center rounded-md text-white text-s font-bold shadow transition",
                        color === "yellow" && "bg-yellow-600 hover:bg-yellow-700",
                        color === "blue" && "bg-blue-600 hover:bg-blue-700"
                    )}>
                    {title}
                </button>
            </div>
        </div>
    );
};

const Tooltip = ({ children }: PropsWithChildren) => {
    return (
        <div className="absolute bottom-14 right-0 opacity-0 group-hover:opacity-100 transition bg-gray-800 text-white text-sm px-2 py-1 rounded shadow-md whitespace-nowrap z-20">
            {children}
        </div>
    );
};

EditButton.Tooltip = Tooltip;