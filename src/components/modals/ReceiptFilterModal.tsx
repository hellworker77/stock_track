import {FormEvent, useMemo, useState} from "react";
import {Modal} from "../ui/modal/Modal";
import {useModal} from "../ui/modal/useModal";
import {Option, Select} from "../ui/Select/Select";
import {Button} from "../ui/button/Button";
import {useListedRequest} from "../../utils/useListedRequest";
import {ReceiptFilter} from "../../@types/filters/receiptFilter";
import {SelectOption} from "../../@types/data/selectOption";
import {Input} from "../ui/input/Input";


interface ReceiptFilterModalProps {
    data: ReceiptFilter;
    callback: (filter: ReceiptFilter) => void;
}

export const ReceiptFilterModal = ({data, callback}: ReceiptFilterModalProps) => {
    const {closeModal} = useModal()

    const [filter, setFilter] = useState<ReceiptFilter>({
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
    } = useListedRequest<SelectOption>(`${process.env.REACT_APP_URL}Resource/options/receipt`, 10, 0);

    const {
        items: units,
        pending: unitPending,
        refetch: refetchUnits,
        fetchNextPage: fetchNextUnits,
        hasNextPage: hasMoreUnits,
    } = useListedRequest<SelectOption>(`${process.env.REACT_APP_URL}Unit/options/receipt`, 10, 0);

    const {
        items: receipt,
        pending: receiptPending,
        refetch: refetchReceipts,
        fetchNextPage: fetchNextReceipts,
        hasNextPage: hasMoreReceipt,
    } = useListedRequest<SelectOption>(`${process.env.REACT_APP_URL}Receipt/options`, 10, 0);


    const resourceOptions: Option<string>[] = useMemo(
        () => resources.map(x => ({ label: x.name, value: x.id! })),
        [resources]
    );

    const unitOptions: Option<string>[] = useMemo(
        () => units.map(x => ({ label: x.name, value: x.id! })),
        [units]
    );

    const receiptOptions: Option<string>[] = useMemo(
        () => receipt.map(x => ({ label: x.name, value: x.id! })),
        [units]
    );

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        callback(filter)
        closeModal();
    }

    return <form onSubmit={handleSubmit}>
        <Modal.Header>Фильтры</Modal.Header>
        <Modal.Body className={"flex flex-col gap-5"} styles={{height: "900px"}}>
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
                label="Поступления"
                multiple
                options={receiptOptions}
                value={[...filter.receiptIds ?? []]}
                onChange={(vals) => {
                    setFilter(prev => ({
                        ...prev,
                        receiptIds: vals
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