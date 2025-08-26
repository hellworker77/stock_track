export interface ReceiptFilter extends Filter {
    receiptIds?: string[];
    resourceIds?: string[];
    unitIds?: string[];
    startDate?: Date;
    endDate?: Date;
}