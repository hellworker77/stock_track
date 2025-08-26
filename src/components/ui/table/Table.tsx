import React, {HTMLAttributes, PropsWithChildren, TdHTMLAttributes} from "react";
import clsx from "clsx";

interface TableProps extends Omit<HTMLAttributes<HTMLTableElement>, "className"> {}

export const Table = ({ children, ...props }: PropsWithChildren<TableProps>) => {
    return (
        <table
            className="min-w-full divide-y divide-gray-200 border border-gray-300"
            {...props}>

            {children}
        </table>
    );
};

const Thead = ({ children }: PropsWithChildren<{}>) => (
    <thead className="bg-gray-50">{children}</thead>
);

const Tbody = ({ children }: PropsWithChildren<{}>) => (
    <tbody className="bg-white divide-y divide-gray-200">{children}</tbody>
);

const Tr = ({ children }: PropsWithChildren<{}>) => (
    <tr>{children}</tr>
);

const Th = ({ children, className = "", ...props }: PropsWithChildren<HTMLAttributes<HTMLTableCellElement>> & { className?: string }) => (
    <th
        scope="col"
        className={`px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider ${className}`}
        {...props}
    >
        {children}
    </th>
);

type TdProps = PropsWithChildren<TdHTMLAttributes<HTMLTableCellElement>> & {
    className?: string;
};

const Td = ({ children, className = "", ...props }: TdProps) => (
    <td
        className={clsx("px-6 py-4 whitespace-nowrap text-sm text-gray-700", className)}
        {...props}
    >
        {children}
    </td>
);

Table.Head = Thead;
Table.Body = Tbody;
Table.Row = Tr;
Table.H = Th;
Table.D = Td;