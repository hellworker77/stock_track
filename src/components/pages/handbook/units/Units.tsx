import {PageContent} from "../../../ui/pageContent/PageContent";
import {Table} from "../../../ui/table/Table";
import {useModal} from "../../../ui/modal/useModal";
import {useSyncedWithQueryState} from "../../../../utils/useSyncedWithQueryState";
import {useListedRequest} from "../../../../utils/useListedRequest";
import {useMutationRequest} from "../../../../utils/useMutationRequest";
import {Button} from "../../../ui/button/Button";
import ActionsMenu from "../../../ui/actionMenu/ActionMenu";
import {Unit} from "../../../../@types/data/unit";
import {UnitModal} from "../../../modals/UnitModal";

export const Units = () => {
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
    } = useListedRequest<Unit>(`${process.env.REACT_APP_URL}Unit/paged/${queryState}`, 10, 0);

    const {execute: changeArchived} = useMutationRequest(`${process.env.REACT_APP_URL}Unit/changeIsArchived`, "PUT")

    const {execute: deleteClient} = useMutationRequest(`${process.env.REACT_APP_URL}Unit`, "DELETE")

    return (
        <PageContent>
            <PageContent.Title>
                Клиенты
                <Button variant="success"
                        onClick={() => {
                            openModal(<UnitModal refetch={refetch}/>)
                        }}>
                    Добавить единицу измерения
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
                            <Table.H style={{width: "0px"}}></Table.H>
                        </Table.Row>
                    </Table.Head>
                    <Table.Body>
                        {items.map((item, index) =>
                            <Table.Row key={index}>
                                <Table.D>{item.name}</Table.D>
                                <Table.D>
                                    <ActionsMenu
                                        actions={[
                                            {
                                                label: 'Редактировать',
                                                onClick: () => openModal(<UnitModal data={item} refetch={refetch}/>)
                                            },
                                            {
                                                label: queryState ? "В работу": "В архив", onClick: () => {
                                                    changeArchived(undefined, {params: {id: item.id, isArchived: !queryState}}).then(refetch)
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