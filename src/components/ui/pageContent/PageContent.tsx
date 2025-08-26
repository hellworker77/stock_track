import React, {PropsWithChildren} from "react";

export const PageContent = ({ children }: PropsWithChildren<{}>) => {
    return (
        <main className="bg-white rounded-md shadow-lg p-6">
            {children}
        </main>
    );
};

const Title = ({ children }: PropsWithChildren) => {
    const childrenArray = React.Children.toArray(children);
    const first = childrenArray[0];
    const rest = childrenArray.slice(1);

    return (
        <div className="flex items-center justify-between mb-4">
            <div>{first}</div>
            <div className="flex items-center gap-2">{rest}</div>
        </div>
    );
};

const Body = ({ children }: PropsWithChildren) => {
    return <div className="text-gray-700 mb-4">{children}</div>;
};

const Footer = ({ children }: PropsWithChildren) => {
    return <div className="text-right text-sm text-gray-500">{children}</div>;
};

PageContent.Title = Title;
PageContent.Body = Body;
PageContent.Footer = Footer;