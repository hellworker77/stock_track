import { DocumentResourceCreateUpdate } from "./documentResourceCreateUpdate";

export interface ShipmentCreateUpdate {
    id?: string;
    number: string;
    date: Date;
    clientId: string;
    isSigned: boolean;
    resources: DocumentResourceCreateUpdate[];
}
