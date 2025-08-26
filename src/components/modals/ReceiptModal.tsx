import {useModal} from "../ui/modal/useModal";
import {FormEvent, useEffect, useMemo, useState} from "react";
import {useMutationRequest} from "../../utils/useMutationRequest";
import {Modal} from "../ui/modal/Modal";
import {Input} from "../ui/input/Input";
import {Button} from "../ui/button/Button";
import {ReceiptCreateUpdate} from "../../@types/data/receiptCreateUpdate";
import {Receipt} from "../../@types/data/receipt";
import {Table} from "../ui/table/Table";
import {useListedRequest} from "../../utils/useListedRequest";
import {SelectOption} from "../../@types/data/selectOption";
import {Option, Select} from "../ui/Select/Select";

interface ReceiptModalProps {
    data?: Receipt;
    refetch?: () => void;
}

export const ReceiptModal = ({data, refetch}: ReceiptModalProps) => {
    const {closeModal} = useModal()

    const isEditMode = useMemo(() => data !== undefined, [data])
    const [receipt, setReceipt] = useState<ReceiptCreateUpdate>(data ? {...data, date: new Date(data.date)} : {
        id: "00000000-0000-0000-0000-000000000000",
        number: "",
        date: new Date(Date.now()),
        resources: []
    });

    const {
        items: resources,
        pending: resourcePending,
        refetch: refetchResource,
        fetchNextPage: fetchNextResources,
        hasNextPage: hasMoreResources,
    } = useListedRequest<SelectOption>(`${process.env.REACT_APP_URL}Resource/options/receipt`, 10, 0, {receiptId: receipt.id});

    const {
        items: units,
        pending: unitPending,
        refetch: refetchUnits,
        fetchNextPage: fetchNextUnits,
        hasNextPage: hasMoreUnits,
    } = useListedRequest<SelectOption>(`${process.env.REACT_APP_URL}Unit/options/receipt`, 10, 0, {receiptId: receipt.id});

    const resourceOptions: Option<string>[] = useMemo(
        () => resources.map(x => ({label: x.name, value: x.id!})),
        [resources]
    );

    const unitOptions: Option<string>[] = useMemo(
        () => units.map(x => ({label: x.name, value: x.id!})),
        [units]
    );

    useEffect(() => {
        if (receipt.resources.length <= 0 || resources.length <= 0 || units.length <= 0) return;

        setReceipt((prev) => ({
            ...prev,
            resources: prev.resources.map((x) => ({
                ...x,
                resourceId: x.resourceId || resources[0].id!,
                unitId: x.unitId || units[0].id!,
            })),
        }));
    }, [resources, units, receipt.resources.length]);

    const {pending, execute} = useMutationRequest(`${process.env.REACT_APP_URL}Receipt/`, isEditMode ? "PUT" : "POST")

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        execute(receipt)
            .then(isSuccess => {
                if (isSuccess) {
                    refetch?.();
                    closeModal();
                }
            })
    }

    return <form onSubmit={handleSubmit}>
        <Modal.Header>{isEditMode ? "Редактирование" : "Создание"} поступления</Modal.Header>
        <Modal.Body>
            <Input label={"Номер поступления"}
                   required
                   type="text"
                   value={receipt.number}
                   onChange={(e) => setReceipt((prev) => ({...prev, number: e.target.value}))}
                   placeholder="Номер поступления"
                   id="receipt.number"
                   size="md"
                   clearable/>

            <Input label={"Дата поступления"}
                   required
                   type="date"
                   value={receipt.date.toISOString().split("T")[0]}
                   onChange={(e) => {
                       setReceipt((prev) => ({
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
                                        setReceipt((prev) => ({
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
                    </Table.Row>
                </Table.Head>
                <Table.Body>
                    {receipt.resources.map((resource, index) => (
                        <Table.Row>
                            <Table.D>
                                <Button
                                    type="button"
                                    variant="warning"
                                    onClick={() => {
                                        setReceipt((prev) => ({
                                            ...prev,
                                            resources: prev.resources.filter((_, i) => i !== index)
                                        }))
                                    }}>x
                                </Button>
                            </Table.D>
                            <Table.D>
                                <Select value={resource.resourceId}
                                        onChange={(val) => {
                                            const newResources = [...receipt.resources];
                                            newResources[index].resourceId = val;
                                            setReceipt((prev) => ({
                                                ...prev,
                                                resources: newResources
                                            }))
                                        }}
                                        options={resourceOptions}/>
                            </Table.D>
                            <Table.D>
                                <Select value={resource.unitId}
                                        onChange={(val) => {
                                            const newResources = [...receipt.resources];
                                            newResources[index].unitId = val;
                                            setReceipt((prev) => ({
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
                                        const newResources = [...receipt.resources];
                                        newResources[index].amount = Number(val.target.value);
                                        setReceipt((prev) => ({
                                            ...prev,
                                            resources: newResources
                                        }))
                                    }}
                                />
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