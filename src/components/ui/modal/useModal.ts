import {ModalContext, ModalCtx} from "./modalContext";
import {useContext} from "react";

export const useModal = (): ModalCtx => {
    const context = useContext(ModalContext);
    if (!context) {
        throw new Error('useModal must be used within a ModalProvider');
    }
    return context;
};