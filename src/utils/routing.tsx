import {JSX} from "react";
import {Clients} from "../components/pages/handbook/clients/Clients";
import {Resources} from "../components/pages/handbook/resources/Resources";
import {Units} from "../components/pages/handbook/units/Units";
import {Balances} from "../components/pages/warehouse/balances/Balances";
import {Receipts} from "../components/pages/warehouse/receipts/Receipts";
import {Shipments} from "../components/pages/warehouse/shipments/Shipments";

export type route = {
    path: string;

    name: string;

    component: JSX.Element | null;

    subroutes?: route[];
}

export const HANDBOOK_ROUTE = "handbook";

export const CLIENTS_ROUTE = "clients";

export const RESOURCES_ROUTE = "resources";

export const UNITS_ROUTE = "units";

export const WAREHOUSE_ROUTE = "warehouse";

export const BALANCES_ROUTE = "balances";

export const RECEIPTS_ROUTE = "receipts";

export const SHIPMENTS_ROUTE = "shipments";

export const routing: route[] = [
    {
        path: HANDBOOK_ROUTE,
        component: null,
        name: "Справочник",
        subroutes: [
            {
                path: CLIENTS_ROUTE,
                component: <Clients />,
                name: "Клиенты",
            },
            {
                path: RESOURCES_ROUTE,
                component: <Resources />,
                name: "Ресурсы",
            },
            {
                path: UNITS_ROUTE,
                component: <Units />,
                name: "Единицы измерения",
            }
        ]
    },
    {
        path: WAREHOUSE_ROUTE,
        component: null,
        name: "Склад",
        subroutes: [
            {
                path: BALANCES_ROUTE,
                component: <Balances />,
                name: "Баланс",
            },
            {
                path: RECEIPTS_ROUTE,
                component: <Receipts />,
                name: "Поступления",
            },
            {
                path: SHIPMENTS_ROUTE,
                component: <Shipments />,
                name: "Отгрузки",
            }
        ]
    }
]