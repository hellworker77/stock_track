import {DocumentResourceCreateUpdate} from "./documentResourceCreateUpdate";

export interface ReceiptCreateUpdate {
    id?: string;
    number: string;
    date: Date;
    resources: DocumentResourceCreateUpdate[];
}