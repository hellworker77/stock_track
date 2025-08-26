import {FormEvent, useMemo, useState} from "react";
import {Modal} from "../ui/modal/Modal";
import {useModal} from "../ui/modal/useModal";
import {Option, Select} from "../ui/Select/Select";
import {Button} from "../ui/button/Button";
import {useListedRequest} from "../../utils/useListedRequest";
import {ShipmentFilter} from "../../@types/filters/shipmentFilter";
import {SelectOption} from "../../@types/data/selectOption";
import {Input} from "../ui/input/Input";


interface ShipmentFilterModalProps {
    data: ShipmentFilter;
    callback: (filter: ShipmentFilter) => void;
}

export const ShipmentFilterModal = ({data, callback}: ShipmentFilterModalProps) => {
    const {closeModal} = useModal()

    const [filter, setFilter] = useState<ShipmentFilter>({
        ...data,
        startDate: new Date(data.startDate ? data.startDate: Date.now()),
        endDate: new Date(data.endDate ? data.endDate: Date.now()),
    });

    const {
        items: resources,
        pending: resourcePending,
        refetch: refetchResource,
        fetchNextPage: fetchNextResources,
        hasNextPage: hasMoreResources,
    } = useListedRequest<SelectOption>(`${process.env.REACT_APP_URL}Resource/options/shipment`, 10, 0);

    const {
        items: units,
        pending: unitPending,
        refetch: refetchUnits,
        fetchNextPage: fetchNextUnits,
        hasNextPage: hasMoreUnits,
    } = useListedRequest<SelectOption>(`${process.env.REACT_APP_URL}Unit/options/shipment`, 10, 0);

    const {
        items: clients,
        pending: clientPending,
        refetch: refetchClients,
        fetchNextPage: fetchNextClients,
        hasNextPage: hasMoreClients,
    } = useListedRequest<SelectOption>(`${process.env.REACT_APP_URL}Client/options`, 10, 0);

    const {
        items: shipments,
        pending: shipmentPending,
        refetch: refetchShipments,
        fetchNextPage: fetchNextShipments,
        hasNextPage: hasMoreShipments,
    } = useListedRequest<SelectOption>(`${process.env.REACT_APP_URL}Shipment/options`, 10, 0);


    const resourceOptions: Option<string>[] = useMemo(
        () => resources.map(x => ({ label: x.name, value: x.id! })),
        [resources]
    );

    const unitOptions: Option<string>[] = useMemo(
        () => units.map(x => ({ label: x.name, value: x.id! })),
        [units]
    );

    const shipmentOptions: Option<string>[] = useMemo(
        () => shipments.map(x => ({ label: x.name, value: x.id! })),
        [shipments]
    );

    const clientOptions: Option<string>[] = useMemo(
        () => clients.map(x => ({ label: x.name, value: x.id! })),
        [clients]
    );

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        callback(filter)
        closeModal();
    }

    return <form onSubmit={handleSubmit}>
        <Modal.Header>Фильтры</Modal.Header>
        <Modal.Body className={"flex flex-col gap-5"} styles={{height: "700px"}}>
            <Select
                label="Ресурсы"
                multiple
                options={resourceOptions}
                value={[...filter.resourceIds ?? []]}
                onChange={(vals) => {
                    setFilter(prev => ({
                        ...prev,
                        resourceIds: vals
                    }))
                }}
            />

            <Select
                label="Единицы измерения"
                multiple
                options={unitOptions}
                value={[...filter.unitIds ?? []]}
                onChange={(vals) => {
                    setFilter(prev => ({
                        ...prev,
                        unitIds: vals
                    }))
                }}
            />

            <Select
                label="Клиенты"
                multiple
                options={clientOptions}
                value={[...filter.clientIds ?? []]}
                onChange={(vals) => {
                    setFilter(prev => ({
                        ...prev,
                        clientIds: vals
                    }))
                }}
            />

            <Select
                label="Отгризки"
                multiple
                options={shipmentOptions}
                value={[...filter.shipmentIds ?? []]}
                onChange={(vals) => {
                    setFilter(prev => ({
                        ...prev,
                        shipmentIds: vals
                    }))
                }}
            />

            <div className="flex gap-4">
                <Input label={"От"}
                       type="date"
                       value={filter.startDate?.toISOString().split("T")[0]}
                       onChange={(e) => {
                           setFilter((prev) => ({
                               ...prev,
                               startDate: e.target.value ? new Date(e.target.value) : new Date(Date.now())
                           }));
                       }}
                       placeholder="Дата от"
                       id="filter.startDate"
                       clearable
                       size="md"/>

                <Input label={"До"}
                       type="date"
                       value={filter.endDate?.toISOString().split("T")[0]}
                       onChange={(e) => {
                           setFilter((prev) => ({
                               ...prev,
                               endDate: e.target.value ? new Date(e.target.value) : new Date(Date.now())
                           }));
                       }}
                       placeholder="Дата до"
                       id="filter.endDate"
                       clearable
                       size="md"/>
            </div>

            <div className="flex justify-end">
                <Button variant="success"
                        type="submit">
                    Применить
                </Button>
            </div>
        </Modal.Body>
    </form>
}