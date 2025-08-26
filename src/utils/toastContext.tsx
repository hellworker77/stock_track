import {ToastMessage, ToastType} from "../@types/toast";
import {createContext, PropsWithChildren, useCallback, useContext, useState} from "react";
import {ToastList} from "../components/ui/toast/ToastList";

const fadeOutTimeInMs = 4000;

interface ToastContextProps {
    add: (message: { text: string; type: ToastType }) => void;
    clear: () => void;
}

const ToastContext = createContext<ToastContextProps | undefined>(undefined);

export const ToastProvider = ({children}: PropsWithChildren) => {
    const [toasts, setToasts] = useState<ToastMessage[]>([]);

    const add = useCallback(({text, type}: Omit<ToastMessage, "id">) => {
        const newToast: ToastMessage = {
            id: crypto.randomUUID(),
            text,
            type,
        }

        setToasts((prev) => [...prev, newToast]);

        setTimeout(() => {
            setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
        }, fadeOutTimeInMs);
    }, []);

    const clear = useCallback(() => {
        setToasts([])
    },[])

    return (
        <ToastContext.Provider value={{add, clear}}>
            {children}
            <ToastList
                toasts={toasts}
                onClose={(id: string) => setToasts((prev) => prev.filter((t) => t.id !== id))} />
        </ToastContext.Provider>
    )
}

export const useToast = (): ToastContextProps => {
    const ctx = useContext(ToastContext);
    if (!ctx) throw new Error("useToast must be used within ToastProvider");
    return ctx;
};