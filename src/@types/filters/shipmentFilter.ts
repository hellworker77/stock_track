export interface ShipmentFilter extends Filter {
    shipmentIds?: string[];
    clientIds?: string[];
    resourceIds?: string[];
    unitIds?: string[];
    startDate?: Date;
    endDate?: Date;
}