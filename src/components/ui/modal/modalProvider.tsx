import {
    PropsWithChildren,
    ReactNode,
    useEffect,
    useState,
} from "react";
import { ModalContext } from "./modalContext";
import {Modal} from "./Modal";

export const ModalProvider = ({ children }: PropsWithChildren) => {
    const [modalContent, setModalContent] = useState<ReactNode | null>(null);
    const [slideLeft, setSlideLeft] = useState(false);

    const openModal = (content: ReactNode, options?: { slideLeft?: boolean }) => {
        setSlideLeft(options?.slideLeft ?? false);
        setModalContent(content);
    };

    const closeModal = () => setModalContent(null);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                closeModal();
            }
        };

        if (modalContent) {
            document.addEventListener("keydown", handleKeyDown);
        }

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [modalContent]);

    return (
        <ModalContext.Provider value={{ openModal, closeModal }}>
            {children}

            <Modal slideLeft={slideLeft} isOpen={!!modalContent} onClose={closeModal}>
                <div onClick={(e) => e.stopPropagation()}>{modalContent}</div>
            </Modal>
        </ModalContext.Provider>
    );
};