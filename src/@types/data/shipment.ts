import { DocumentResource } from "./documentResource";

export interface Shipment {
    id: string;
    number: string;
    date: Date;
    clientName: string;
    clientId: string;
    isSigned: boolean;
    resources: DocumentResource[];
}