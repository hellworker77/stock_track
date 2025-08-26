export type ToastType = "success" | "error" | "info" | "warning";

export interface ToastMessage {
    id: string;
    text: string;
    type: ToastType;
}