import {DocumentResource} from "./documentResource";

export interface Receipt {
    id?: string;
    number: string;
    date: Date;
    resources: DocumentResource[];
}