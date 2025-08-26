import React, {JSX} from 'react';
import {BrowserRouter, Route, Routes} from "react-router-dom";
import {routing} from "../../../utils/routing";
import {Layout} from "../layout/Layout";
import {FirstRouteRedirectOrNotFound} from "../firstRouteRedirectOrNotFound/NotFound";

const renderRoutes = (routes: typeof routing, basePath = ""): JSX.Element[] => {
    return routes.flatMap(route => {
        const fullPath = `${basePath}/${route.path}`.replace(/\/+/g, "/");
        const currentRoute = <Route key={fullPath} path={fullPath} element={route.component} />;

        if (route.subroutes) {
            return [currentRoute, ...renderRoutes(route.subroutes, fullPath)];
        }

        return [currentRoute];
    });
};

export const App = () => {
    return (
        <div className="min-h-screen bg-gray-100 font-mono flex flex-col">
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Layout/>}>
                        {renderRoutes(routing)}
                        <Route path="/" element={<FirstRouteRedirectOrNotFound />} />
                        <Route path="/*" element={<FirstRouteRedirectOrNotFound />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </div>
    );
}
