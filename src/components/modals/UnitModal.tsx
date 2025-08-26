import {Input} from "../ui/input/Input";
import {Modal} from "../ui/modal/Modal";
import {Button} from "../ui/button/Button";
import {FormEvent, useMemo, useState} from "react";
import {useMutationRequest} from "../../utils/useMutationRequest";
import {useModal} from "../ui/modal/useModal";
import { Unit } from "../../@types/data/unit";

interface UnitModalProps {
    data?: Unit;
    refetch?: () => void;
}

export const UnitModal = ({data, refetch}: UnitModalProps) => {
    const {closeModal} = useModal()

    const isEditMode = useMemo(() => data !== undefined, [data])
    const [unit, setUnit] = useState<Unit>(data? data : {
        name: ""
    });

    const {pending, execute} = useMutationRequest(`${process.env.REACT_APP_URL}Unit/`, isEditMode? "PUT": "POST")

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        execute(unit)
            .then(isSuccess => {
                if(isSuccess){
                    refetch?.();
                    closeModal();
                }
            })
    }

    return <form onSubmit={handleSubmit}>
        <Modal.Header>{isEditMode?"Редактирование":"Создание"} единицы измерения</Modal.Header>
        <Modal.Body>
            <Input label={"Наименование единицы измерения"}
                   required
                   value={unit.name}
                   onChange={(e) => setUnit((prev) => ({ ...prev, name: e.target.value }))}
                   placeholder="Наименование единицы измерения"
                   id="unit.name"
                   size="md"
                   clearable/>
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