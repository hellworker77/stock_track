import {PageContent} from "../../../ui/pageContent/PageContent";
import {Table} from "../../../ui/table/Table";
import {useModal} from "../../../ui/modal/useModal";
import {useSyncedWithQueryState} from "../../../../utils/useSyncedWithQueryState";
import {useListedRequest} from "../../../../utils/useListedRequest";
import {ShipmentFilter} from "../../../../@types/filters/shipmentFilter";
import {Button} from "../../../ui/button/Button";
import {ShipmentFilterModal} from "../../../modals/ShipmentFilterModal";
import {ShipmentModal} from "../../../modals/ShipmentModal";
import React from "react";
import {Shipment} from "../../../../@types/data/shipment";
import {Capsule} from "../../../ui/Capsule/Capsule";
import {useMutationRequest} from "../../../../utils/useMutationRequest";
import ActionsMenu from "../../../ui/actionMenu/ActionMenu";

export const Shipments = () => {
    const {openModal} = useModal();

    const {queryState, setQueryState} = useSyncedWithQueryState<ShipmentFilter>(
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
    } = useListedRequest<Shipment>(`${process.env.REACT_APP_URL}Shipment/paged`, 10, 0, queryState);

    const {execute: sign} = useMutationRequest(`${process.env.REACT_APP_URL}Shipment/sign`, "POST")

    const {execute: revoke} = useMutationRequest(`${process.env.REACT_APP_URL}Shipment/revoke`, "POST")

    const {execute: deleteShipment} = useMutationRequest(`${process.env.REACT_APP_URL}Shipment`, "DELETE")

    return (
        <PageContent>
            <PageContent.Title>
                Отгрузки
                Поступления
                <Button variant="primary"
                        onClick={() => openModal(<ShipmentModal refetch={refetch}/>)}>
                    Добавить
                </Button>
                <Button variant="success"
                        onClick={() => {
                            openModal(<ShipmentFilterModal data={queryState}
                                                          callback={setQueryState}/>, {slideLeft: true})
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
                            <Table.H>Клиент</Table.H>
                            <Table.H>Статус</Table.H>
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
                                                <Table.D rowSpan={x.resources.length} className="align-top">{x.clientName}</Table.D>
                                                <Table.D rowSpan={x.resources.length} className="align-top">
                                                    <Capsule variant={x.isSigned? "success": "warning"}>
                                                        {x.isSigned? "": "не"} подписан
                                                    </Capsule>
                                                </Table.D>
                                            </>
                                        )}
                                        <Table.D>{r.resourceName}</Table.D>
                                        <Table.D>{r.unitName}</Table.D>
                                        <Table.D>{r.amount}</Table.D>
                                        {rIndex === 0 && x.isSigned && (<>
                                            <Table.D rowSpan={x.resources.length} className="align-top">
                                                {
                                                    <ActionsMenu
                                                        actions={[
                                                            {
                                                                label: 'Отозвать подпись', onClick: () => {
                                                                    revoke(undefined, {params: {id: x.id}}).then(refetch)
                                                                }
                                                            },
                                                        ]}/>
                                                }
                                            </Table.D>
                                        </>)}
                                        {rIndex === 0 && !x.isSigned && (<>
                                            <Table.D rowSpan={x.resources.length} className="align-top">
                                                {
                                                    <ActionsMenu
                                                        actions={[
                                                            {
                                                                label: 'Редактировать', onClick: () => {
                                                                    openModal(<ShipmentModal data={x} refetch={refetch}/>)
                                                                }
                                                            },
                                                            {
                                                                label: 'Подписать', onClick: () => {
                                                                    sign(undefined, {params: {id: x.id}}).then(refetch)
                                                                }
                                                            },
                                                            {
                                                                label: 'Удалить', onClick: () => {
                                                                    deleteShipment(undefined, {params: {id: x.id}}).then(refetch)
                                                                }
                                                            },
                                                        ]}/>
                                                }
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