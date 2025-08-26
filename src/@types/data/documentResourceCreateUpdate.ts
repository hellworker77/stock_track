export interface DocumentResourceCreateUpdate {
    documentId?: string; // used as ReceiptDocumentId or ShipmentDocumentId
    resourceId: string;
    unitId: string;
    amount: number;
}