import {ReactNode, createContext} from "react";

export interface ModalCtx {
    openModal: (content: ReactNode, options?: { slideLeft?: boolean, width?: string }) => void;
    closeModal: () => void;
}

export const ModalContext = createContext<ModalCtx | undefined>(undefined);