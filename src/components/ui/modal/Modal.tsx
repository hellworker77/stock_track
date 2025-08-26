import React, {PropsWithChildren, useState, useEffect, CSSProperties} from "react";
import {useModal} from "./useModal";
import clsx from "clsx";

interface ModalProps extends PropsWithChildren {
    slideLeft?: boolean;
    width?: string;
    isOpen: boolean;
    onClose: () => void;
}

export const Modal = ({children, slideLeft = false, isOpen, onClose, width="700px"}: ModalProps) => {
    const [render, setRender] = useState(isOpen);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setRender(true);
            if (slideLeft) {
                const frame = requestAnimationFrame(() => {
                    setTimeout(() => setVisible(true), 10);
                });
                return () => cancelAnimationFrame(frame);
            } else {
                setVisible(true);
            }
        } else {
            if (slideLeft) {
                setVisible(false);
                const timeout = setTimeout(() => setRender(false), 300);
                return () => clearTimeout(timeout);
            } else {
                setVisible(false);
                setRender(false);
            }
        }
    }, [isOpen, slideLeft]);

    if (!render) return null;

    return (
        <>
            <div
                className={clsx(
                    "fixed inset-0 bg-black bg-opacity-50 z-40",
                    {
                        "transition-opacity duration-300": slideLeft,
                        "opacity-100": visible,
                        "opacity-0 pointer-events-none": !visible,
                    }
                )}
                onClick={onClose}
                aria-hidden="true"
            />

            <div
                style={slideLeft ? { width } : undefined}
                onSubmit={(e) => e.preventDefault()}
                role="dialog"
                aria-modal="true"
                className={clsx(
                    "fixed z-50 bg-white shadow-lg mx-auto",
                    {
                        "top-0 right-0 h-full p-6 transform transition-transform duration-300": slideLeft,
                        "translate-x-0": slideLeft && visible,
                        "translate-x-full": slideLeft && !visible,
                        "rounded-xl": !slideLeft,
                        "top-1/2 left-1/2 p-6 transform -translate-x-1/2 -translate-y-1/2 max-h-[90vh] overflow-auto": !slideLeft,
                    }
                )}>
                <div className={clsx({"h-full flex flex-col": slideLeft})}>{children}</div>
            </div>
        </>
    );
};

const ModalHeader = ({children}: PropsWithChildren) => {
    const {closeModal} = useModal();

    return (
        <div className="flex items-center justify-between mb-4">
            <div className="text-xl font-semibold">{children}</div>
            <button
                onClick={closeModal}
                className="text-gray-500 hover:text-gray-700 transition"
                aria-label="Закрыть модалку">
                &#x2715;
            </button>
        </div>
    );
};

const ModalBody = ({children, styles , className = ""}: PropsWithChildren & {styles?: CSSProperties, className?:  string | undefined}) => (
    <div style={styles} className={clsx("text-gray-700 mb-4 flex-grow overflow-auto", className)}>{children}</div>
);

const ModalFooter = ({children}: PropsWithChildren) => (
    <div className="flex justify-end gap-2">{children}</div>
);

Modal.Header = ModalHeader;
Modal.Body = ModalBody;
Modal.Footer = ModalFooter;
