import {NavLink} from "react-router-dom";
import {HANDBOOK_ROUTE, WAREHOUSE_ROUTE} from "../../../utils/routing";

export const Nav = () => {
    return (
        <header className="flex items-center justify-between px-6 py-4 bg-white shadow-md">
            <p className="text-xl font-bold text-gray-800">Stock Track</p>
            <div className="flex space-x-6">
                <NavLink
                    to={WAREHOUSE_ROUTE}
                    className={({ isActive }) =>
                        isActive
                            ? 'text-blue-600 font-medium underline'
                            : 'text-gray-700 hover:text-blue-500 transition-colors'
                    }
                >
                    Склад
                </NavLink>
                <NavLink
                    to={HANDBOOK_ROUTE}
                    className={({ isActive }) =>
                        isActive
                            ? 'text-blue-600 font-medium underline'
                            : 'text-gray-700 hover:text-blue-500 transition-colors'
                    }
                >
                    Справочник
                </NavLink>
            </div>
        </header>
    );
}