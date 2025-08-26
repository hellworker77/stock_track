import {FormEvent, useMemo, useState} from "react";
import {BalanceFilter} from "../../@types/filters/balanceFilter";
import {Modal} from "../ui/modal/Modal";
import {useModal} from "../ui/modal/useModal";
import {Option, Select} from "../ui/Select/Select";
import {Button} from "../ui/button/Button";
import {useListedRequest} from "../../utils/useListedRequest";
import {SelectOption} from "../../@types/data/selectOption";


interface BalanceFilterModalProps {
    data: BalanceFilter;
    callback: (filter: BalanceFilter) => void;
}

export const BalanceFilterModal = ({data, callback}: BalanceFilterModalProps) => {
    const {closeModal} = useModal()

    const [filter, setFilter] = useState<BalanceFilter>(data);

    const {
        items: resources,
        pending: resourcePending,
        refetch: refetchResource,
        fetchNextPage: fetchNextResources,
        hasNextPage: hasMoreResources,
    } = useListedRequest<SelectOption>(`${process.env.REACT_APP_URL}Resource/options/balance`, 10, 0);

    const {
        items: units,
        pending: unitPending,
        refetch: refetchUnits,
        fetchNextPage: fetchNextUnits,
        hasNextPage: hasMoreUnits,
    } = useListedRequest<SelectOption>(`${process.env.REACT_APP_URL}Unit/options/balance`, 10, 0);


    const resourceOptions: Option<string>[] = useMemo(
        () => resources.map(x => ({ label: x.name, value: x.id! })),
        [resources]
    );

    const unitOptions: Option<string>[] = useMemo(
        () => units.map(x => ({ label: x.name, value: x.id! })),
        [units]
    );

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        callback(filter)
        closeModal();
    }

    return <form onSubmit={handleSubmit}>
        <Modal.Header>Фильтры</Modal.Header>
        <Modal.Body className={"flex flex-col gap-5 h-screen"}>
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

            <div className="flex justify-end">
                <Button variant="success"
                        type="submit">
                    Применить
                </Button>
            </div>
        </Modal.Body>
    </form>
}