import {Input} from "../ui/input/Input";
import {Modal} from "../ui/modal/Modal";
import {Button} from "../ui/button/Button";
import {FormEvent, useMemo, useState} from "react";
import {useMutationRequest} from "../../utils/useMutationRequest";
import {useModal} from "../ui/modal/useModal";
import {Resource} from "../../@types/data/resource";

interface ResourceModalProps {
    data?: Resource;
    refetch?: () => void;
}

export const ResourceModal = ({data, refetch}: ResourceModalProps) => {
    const {closeModal} = useModal()

    const isEditMode = useMemo(() => data !== undefined, [data])
    const [resource, setResource] = useState<Resource>(data? data : {
        name: ""
    });

    const {pending, execute} = useMutationRequest(`${process.env.REACT_APP_URL}Resource/`, isEditMode? "PUT": "POST")

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        execute(resource)
            .then(isSuccess => {
                if(isSuccess){
                    refetch?.();
                    closeModal();
                }
            })
    }

    return <form onSubmit={handleSubmit}>
        <Modal.Header>{isEditMode?"Редактирование":"Создание"} ресурса</Modal.Header>
        <Modal.Body>
            <Input label={"Наименование ресурса"}
                   required
                   value={resource.name}
                   onChange={(e) => setResource((prev) => ({ ...prev, name: e.target.value }))}
                   placeholder="Наименование ресурса"
                   id="resource.name"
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