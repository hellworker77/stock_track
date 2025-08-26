import { Input } from "../ui/input/Input";
import {Modal} from "../ui/modal/Modal";
import {Button} from "../ui/button/Button";
import {Client} from "../../@types/data/client";
import {FormEvent, useMemo, useState} from "react";
import {useMutationRequest} from "../../utils/useMutationRequest";
import {useModal} from "../ui/modal/useModal";

interface ClientModalProps {
    data?: Client;
    refetch?: () => void;
}

export const ClientModal = ({data, refetch}: ClientModalProps) => {
    const {closeModal} = useModal()

    const isEditMode = useMemo(() => data !== undefined, [data])
    const [client, setClient] = useState<Client>(data? data : {
        name: "",
        address: ""
    });

    const {pending, execute} = useMutationRequest(`${process.env.REACT_APP_URL}Client/`, isEditMode? "PUT": "POST")

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        execute(client)
            .then(isSuccess => {
                if(isSuccess){
                    refetch?.();
                    closeModal();
                }
            })
    }

    return <form onSubmit={handleSubmit}>
        <Modal.Header>{isEditMode?"Редактирование":"Создание"} клиента</Modal.Header>
        <Modal.Body>
            <Input label={"Наименование клиента"}
                   required
                   value={client.name}
                   onChange={(e) => setClient((prev) => ({ ...prev, name: e.target.value }))}
                   placeholder="Наименование клиента"
                   id="client.name"
                   size="md"
                   clearable/>

            <Input label={"Адрес клиента"}
                   required
                   value={client.address}
                   onChange={(e) => setClient((prev) => ({ ...prev, address: e.target.value }))}
                   placeholder="Адрес клиента"
                   id="client.address"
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