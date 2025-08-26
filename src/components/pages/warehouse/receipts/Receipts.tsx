import {PageContent} from "../../../ui/pageContent/PageContent";
import {Table} from "../../../ui/table/Table";
import {Button} from "../../../ui/button/Button";
import {useModal} from "../../../ui/modal/useModal";
import {ReceiptModal} from "../../../modals/ReceiptModal";
import {ReceiptFilterModal} from "../../../modals/ReceiptFilterModal";
import {useSyncedWithQueryState} from "../../../../utils/useSyncedWithQueryState";
import {useListedRequest} from "../../../../utils/useListedRequest";
import {Receipt} from "../../../../@types/data/receipt";
import {ReceiptFilter} from "../../../../@types/filters/receiptFilter";
import React from "react";
import ActionsMenu from "../../../ui/actionMenu/ActionMenu";
import {useMutationRequest} from "../../../../utils/useMutationRequest";

export const Receipts = () => {
    const {openModal} = useModal();

    const {queryState, setQueryState} = useSyncedWithQueryState<ReceiptFilter>(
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
    } = useListedRequest<Receipt>(`${process.env.REACT_APP_URL}Receipt/paged`, 10, 0, queryState);

    const {execute: deleteReceipt} = useMutationRequest(`${process.env.REACT_APP_URL}Receipt`, "DELETE")

    return (
        <PageContent>
            <PageContent.Title>
                Поступления
                <Button variant="primary"
                        onClick={() => openModal(<ReceiptModal refetch={refetch}/>)}>
                    Добавить
                </Button>
                <Button variant="success"
                        onClick={() => {
                            openModal(<ReceiptFilterModal data={queryState} callback={setQueryState}/>, {slideLeft: true})
                        }}>
                    Фильтры
                </Button>
            </PageContent.Title>
            <PageContent.Body>
                <Table>
                    <Table.Head>
                        <Table.Row>
                            <Table.H>Номер</Table.H>
                            <Table.H>Дата</Table.H>
                            <Table.H>Ресурс</Table.H>
                            <Table.H>Единица измерения</Table.H>
                            <Table.H>Количество</Table.H>
                            <Table.H style={{width: "0px"}}></Table.H>
                        </Table.Row>
                    </Table.Head>
                    <Table.Body>
                        {items.map((x, index) => (
                            <React.Fragment key={index}>
                                {x.resources.map((r, rIndex) => (
                                    <Table.Row key={rIndex}>
                                        {rIndex === 0 && (
                                            <>
                                                <Table.D rowSpan={x.resources.length} className="align-top">{x.number}</Table.D>
                                                <Table.D rowSpan={x.resources.length} className="align-top">
                                                    {new Date(x.date).toISOString().split("T")[0]}
                                                </Table.D>
                                            </>
                                        )}
                                        <Table.D>{r.resourceName}</Table.D>
                                        <Table.D>{r.unitName}</Table.D>
                                        <Table.D>{r.amount}</Table.D>
                                        {rIndex === 0 && (<>
                                            <Table.D rowSpan={x.resources.length} className="align-top">
                                                <ActionsMenu
                                                    actions={[
                                                        {
                                                            label: 'Редактировать',
                                                            onClick: () => openModal(<ReceiptModal data={x} refetch={refetch}/>)
                                                        },
                                                        {
                                                            label: 'Удалить', onClick: () => {
                                                                deleteReceipt(undefined, {params: {id: x.id}}).then(refetch)
                                                            }
                                                        },
                                                    ]}/>
                                            </Table.D>
                                        </>)}
                                    </Table.Row>
                                ))}
                            </React.Fragment>
                        ))}
                    </Table.Body>
                </Table>
            </PageContent.Body>
        </PageContent>
    )
}