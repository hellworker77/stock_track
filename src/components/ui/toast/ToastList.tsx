import {ToastMessage} from "../../../@types/toast";

interface ToastListProps {
    toasts: ToastMessage[];
    onClose: (id: string) => void;
}

export const ToastList = ({ toasts, onClose }: ToastListProps) => {
    return (
        <div className="fixed top-4 right-4 flex flex-col gap-2 items-end z-50">
            {toasts.map((toast) => (
                <div
                    key={toast.id}
                    className={`flex flex-col px-4 py-3 rounded shadow-lg min-w-[250px] text-white animate-fade-in transition-opacity duration-300
                        ${getColor(toast.type)}`}
                >
                    <div className="flex justify-between items-center mb-1">
                        <strong className="text-sm">{getTitle(toast.type)}</strong>
                        <button
                            onClick={() => onClose(toast.id)}
                            className="ml-3 font-bold text-white hover:opacity-75"
                        >
                            ×
                        </button>
                    </div>
                    <span className="text-sm">{toast.text}</span>
                </div>
            ))}
        </div>
    );
};

const getColor = (type: string) => {
    switch (type) {
        case "success":
            return "bg-green-500";
        case "error":
            return "bg-red-500";
        case "info":
            return "bg-blue-500";
        case "warning":
            return "bg-yellow-500 text-black";
        default:
            return "bg-gray-800";
    }
}

const getTitle = (type: string) => {
    switch (type) {
        case "success":
            return "Успешно";
        case "error":
            return "Ошибка";
        case "info":
            return "Информация";
        case "warning":
            return "Внимание";
        default:
            return "Сообщение";
    }
};