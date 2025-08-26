import {PageContent} from "../../../ui/pageContent/PageContent";
import {Table} from "../../../ui/table/Table";
import {Button} from "../../../ui/button/Button";
import {useModal} from "../../../ui/modal/useModal";
import {BalanceFilter} from "../../../../@types/filters/balanceFilter";
import {BalanceFilterModal} from "../../../modals/BalanceFilterModal";
import {useListedRequest} from "../../../../utils/useListedRequest";
import {useSyncedWithQueryState} from "../../../../utils/useSyncedWithQueryState";
import {Balance} from "../../../../@types/data/balance";

export const Balances = () => {
    const {openModal} = useModal();

    const {queryState, setQueryState} = useSyncedWithQueryState<BalanceFilter>(
        "filter",
        (v) => typeof v === "string" ? JSON.parse(v) : {},
        (v) => JSON.stringify(v),
    );

    const {
        items,
        pending,
        refetch,
        fetchNextPage,
        hasNextPage
    } = useListedRequest<Balance>(`${process.env.REACT_APP_URL}Balance/paged`, 10, 0, queryState);

    return <PageContent>
        <PageContent.Title>
            Баланс
            <Button variant="success"
                    onClick={() => {
                        openModal(<BalanceFilterModal data={queryState} callback={setQueryState}/>, {slideLeft: true})
                    }}>
                Фильтры
            </Button>
        </PageContent.Title>
        <PageContent.Body>
            <Table>
                <Table.Head>
                <Table.Row>
                    <Table.H>Ресурс</Table.H>
                    <Table.H>Единица измерения</Table.H>
                    <Table.H>Количество</Table.H>
                </Table.Row>
                </Table.Head>
                <Table.Body>
                    {items.map((item, index) => (
                        <Table.Row key={index}>
                            <Table.D>{item.resourceName}</Table.D>
                            <Table.D>{item.unitName}</Table.D>
                            <Table.D>{item.amount}</Table.D>
                        </Table.Row>
                    ))}
                </Table.Body>
            </Table>
        </PageContent.Body>
    </PageContent>
}