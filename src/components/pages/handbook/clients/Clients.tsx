import {PageContent} from "../../../ui/pageContent/PageContent";
import {Table} from "../../../ui/table/Table";
import ActionsMenu from "../../../ui/actionMenu/ActionMenu";
import {useSyncedWithQueryState} from "../../../../utils/useSyncedWithQueryState";
import {useListedRequest} from "../../../../utils/useListedRequest";
import {useModal} from "../../../ui/modal/useModal";
import {Button} from "../../../ui/button/Button";
import {ClientModal} from "../../../modals/ClientModal";
import {Client} from "../../../../@types/data/client";
import {useMutationRequest} from "../../../../utils/useMutationRequest";

export const Clients = () => {
    const {openModal} = useModal();

    const {queryState, setQueryState} = useSyncedWithQueryState<boolean>(
        "isArchived",
        (v) => typeof v === "string" && v === "true",
        (v) => v ? "true" : "false",
    );

    const {
        items,
        pending,
        refetch,
        fetchNextPage,
        hasNextPage
    } = useListedRequest<Client>(`${process.env.REACT_APP_URL}Client/paged/${queryState}`, 10, 0);

    const {execute: changeArchived} = useMutationRequest(`${process.env.REACT_APP_URL}Client/changeIsArchived`, "PUT")

    const {execute: deleteClient} = useMutationRequest(`${process.env.REACT_APP_URL}Client`, "DELETE")

    return (
        <PageContent>
            <PageContent.Title>
                Клиенты
                <Button variant="success"
                        onClick={() => {
                            openModal(<ClientModal refetch={refetch}/>)
                        }}>
                    Добавить клиента
                </Button>
                <Button variant={queryState ? "primary" : "warning"}
                        loading={pending}
                        onClick={() => setQueryState(!queryState)}>
                    {queryState ? "К рабочим" : "К архиву"}
                </Button>
            </PageContent.Title>
            <PageContent.Body>
                <Table>
                    <Table.Head>
                        <Table.Row>
                            <Table.H>Наименование</Table.H>
                            <Table.H>Адрес</Table.H>
                            <Table.H style={{width: "0px"}}></Table.H>
                        </Table.Row>
                    </Table.Head>
                    <Table.Body>
                        {items.map((item, index) =>
                            <Table.Row key={index}>
                                <Table.D>{item.name}</Table.D>
                                <Table.D>{item.address}</Table.D>
                                <Table.D>
                                    <ActionsMenu
                                        actions={[
                                            {
                                                label: 'Редактировать',
                                                onClick: () => openModal(<ClientModal data={item} refetch={refetch}/>)
                                            },
                                            {
                                                label: queryState ? "В работу" : "В архив", onClick: () => {
                                                    changeArchived(undefined, {
                                                        params: {
                                                            id: item.id,
                                                            isArchived: !queryState
                                                        }
                                                    }).then(refetch)
                                                }
                                            },
                                            {
                                                label: 'Удалить', onClick: () => {
                                                    deleteClient(undefined, {params: {id: item.id}}).then(refetch)
                                                }
                                            },
                                        ]}/>
                                </Table.D>
                            </Table.Row>
                        )}
                    </Table.Body>
                </Table>
                {(hasNextPage && !pending) && (
                    <div className="flex justify-center mt-4">
                        <Button variant="link"
                                onClick={fetchNextPage}>
                            Загрузить ещё
                        </Button>
                    </div>
                )}
            </PageContent.Body>
        </PageContent>
    )
}