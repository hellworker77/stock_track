import {useModal} from "../ui/modal/useModal";
import {FormEvent, useEffect, useMemo, useState} from "react";
import {useMutationRequest} from "../../utils/useMutationRequest";
import {Modal} from "../ui/modal/Modal";
import {Input} from "../ui/input/Input";
import {Button} from "../ui/button/Button";
import {Shipment} from "../../@types/data/shipment";
import {ShipmentCreateUpdate} from "../../@types/data/shipmentCreateUpdate";
import {Table} from "../ui/table/Table";
import {useListedRequest} from "../../utils/useListedRequest";
import {SelectOption} from "../../@types/data/selectOption";
import {Option, Select} from "../ui/Select/Select";
import {useRequest} from "../../utils/useRequest";
import {BalancePairId} from "../../@types/data/balancePairId";
import {Spinner} from "../ui/spinner/Spinner";
import {Balance} from "../../@types/data/balance";

interface ShipmentModalProps {
    data?: Shipment;
    refetch?: () => void;
}

export const ShipmentModal = ({data, refetch}: ShipmentModalProps) => {
    const {closeModal} = useModal()

    const isEditMode = useMemo(() => data !== undefined, [data])

    const [shipment, setShipment] = useState<ShipmentCreateUpdate>(data ? {...data, date: new Date(data.date)} : {
        id: "00000000-0000-0000-0000-000000000000",
        number: "",
        date: new Date(Date.now()),
        isSigned: false,
        clientId: "",
        resources: []
    });

    const {
        items: resources,
        pending: resourcePending,
        refetch: refetchResource,
        fetchNextPage: fetchNextResources,
        hasNextPage: hasMoreResources,
    } = useListedRequest<SelectOption>(`${process.env.REACT_APP_URL}Resource/options/shipment`, 10, 0, {shipmentId: shipment.id});

    const {
        items: units,
        pending: unitPending,
        refetch: refetchUnits,
        fetchNextPage: fetchNextUnits,
        hasNextPage: hasMoreUnits,
    } = useListedRequest<SelectOption>(`${process.env.REACT_APP_URL}Unit/options/shipment`, 10, 0, {shipmentId: shipment.id});

    const resourceOptions: Option<string>[] = useMemo(
        () => resources.map(x => ({label: x.name, value: x.id!})),
        [resources]
    );

    const unitOptions: Option<string>[] = useMemo(
        () => units.map(x => ({label: x.name, value: x.id!})),
        [units]
    );

    useEffect(() => {
        if (shipment.resources.length <= 0 || resources.length <= 0 || units.length <= 0) return;

        setShipment((prev) => ({
            ...prev,
            resources: prev.resources.map((x) => ({
                ...x,
                resourceId: x.resourceId || resources[0].id!,
                unitId: x.unitId || units[0].id!,
            })),
        }));
    }, [resources, units, shipment.resources.length]);

    const {
        items: clients,
        pending: clientPending,
        refetch: refetchClients,
        fetchNextPage: fetchNextClients,
        hasNextPage: hasMoreClients,
    } = useListedRequest<SelectOption>(`${process.env.REACT_APP_URL}Client/options`, 10, 0, {id: data?.id});

    const clientOptions: Option<string>[] = useMemo(
        () => clients.map(x => ({label: x.name, value: x.id!})),
        [clients]
    );

    useEffect(() => {
        if (shipment.clientId === "" && clientOptions.length > 0) {
            setShipment((prev) => ({
                ...prev,
                clientId: clientOptions[0].value
            }))
        }
    }, [clientOptions])

    const {pending, execute} = useMutationRequest(`${process.env.REACT_APP_URL}Shipment/`, isEditMode ? "PUT" : "POST")

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        execute(shipment)
            .then(isSuccess => {
                if (isSuccess) {
                    refetch?.();
                    closeModal();
                }
            })
    }

    const balancePairIds: BalancePairId[] = useMemo(() => {
        return shipment.resources
            .filter(x => x.resourceId && x.unitId)
            .map(x => ({resourceId: x.resourceId, unitId: x.unitId}))
    }, [JSON.stringify(shipment.resources)])

    const {
        data: balancesAvailable,
        pending: balancePending,
        refetch: refetchBalance,
    } = useRequest<Balance[]>(`${process.env.REACT_APP_URL}Balance/batch`, {pairIds: balancePairIds})

    return <form onSubmit={handleSubmit}>
        <Modal.Header>{isEditMode ? "Редактирование" : "Создание"} Отгрузки</Modal.Header>
        <Modal.Body>
            <Input label={"Номер отгрузки"}
                   required
                   type="text"
                   value={shipment.number}
                   onChange={(e) => setShipment((prev) => ({...prev, number: e.target.value}))}
                   placeholder="Номер поступления"
                   id="receipt.number"
                   size="md"
                   clearable/>

            <Select
                label="Клиенты"
                options={clientOptions}
                value={shipment.clientId}
                onChange={(val) => {
                    setShipment(prev => ({
                        ...prev,
                        clientId: val
                    }))
                }}
            />

            <Input label={"Дата отгрузки"}
                   required
                   type="date"
                   value={shipment.date.toISOString().split("T")[0]}
                   onChange={(e) => {
                       setShipment((prev) => ({
                           ...prev,
                           date: e.target.value ? new Date(e.target.value) : new Date(Date.now())
                       }));
                   }}
                   placeholder="Дата поступления"
                   id="receipt.date"
                   clearable
                   size="md"/>

            <Table>
                <Table.Head>
                    <Table.Row>
                        <Table.H>
                            <Button type="button"
                                    variant="success"
                                    disabled={unitOptions.length <= 0 || resourceOptions.length <= 0}
                                    onClick={() => {
                                        setShipment((prev) => ({
                                            ...prev,
                                            resources: [...prev.resources, {
                                                resourceId: "",
                                                unitId: "",
                                                amount: 0
                                            }]
                                        }))
                                    }}>+
                            </Button>
                        </Table.H>
                        <Table.H>
                            Ресурс
                        </Table.H>
                        <Table.H>
                            Единица измерения
                        </Table.H>
                        <Table.H>
                            Количество
                        </Table.H>
                        <Table.H>
                            Доступно
                        </Table.H>
                    </Table.Row>
                </Table.Head>
                <Table.Body>
                    {shipment.resources.map((resource, index) => (
                        <Table.Row key={index}>
                            <Table.D>
                                <Button
                                    type="button"
                                    variant="warning"
                                    onClick={() => {
                                        setShipment((prev) => ({
                                            ...prev,
                                            resources: prev.resources.filter((_, i) => i !== index)
                                        }))
                                    }}>x
                                </Button>
                            </Table.D>
                            <Table.D>
                                <Select value={resource.resourceId}
                                        onChange={(val) => {
                                            const newResources = [...shipment.resources];
                                            newResources[index].resourceId = val;
                                            setShipment((prev) => ({
                                                ...prev,
                                                resources: newResources
                                            }))
                                        }}
                                        options={resourceOptions}/>
                            </Table.D>
                            <Table.D>
                                <Select value={resource.unitId}
                                        onChange={(val) => {
                                            const newResources = [...shipment.resources];
                                            newResources[index].unitId = val;
                                            setShipment((prev) => ({
                                                ...prev,
                                                resources: newResources
                                            }))
                                        }}
                                        options={unitOptions}/>
                            </Table.D>
                            <Table.D>
                                <Input
                                    type="number"
                                    value={resource.amount}
                                    onChange={(val) => {
                                        const newResources = [...shipment.resources];
                                        newResources[index].amount = Number(val.target.value);
                                        setShipment((prev) => ({
                                            ...prev,
                                            resources: newResources
                                        }))
                                    }}
                                />
                            </Table.D>
                            <Table.D className="flex justify-center items-center">
                                {balancePending ? (
                                    <Spinner/>
                                ) : (
                                    balancesAvailable?.find(
                                        x => x.resourceId === resource.resourceId && x.unitId === resource.unitId
                                    )?.amount ?? "0"
                                )}
                            </Table.D>
                        </Table.Row>
                    ))}
                </Table.Body>
            </Table>

        </Modal.Body>
        <Modal.Footer>
            <Button variant="success"
                    loading={pending}
                    type="submit">
                Сохранить
            </Button>
        </Modal.Footer>
    </form>
}