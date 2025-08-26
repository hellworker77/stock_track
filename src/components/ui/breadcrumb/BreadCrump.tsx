import "./breadcrumb.scss"
import {NavLink, useLocation} from "react-router-dom";
import {useEffect, useState} from "react";
import {route, routing} from "../../../utils/routing";
import React from "react";

type Path = {
    name: string;

    path: string;
}

const findRouteChain = (
    routes: route[],
    pathParts: string[],
    basePath = ""
): Path[] | null => {
    for (const route of routes) {
        const fullPath = `${basePath}/${route.path}`.replace(/\/+/g, "/");
        const match =
            route.path === pathParts[0] ||
            (route.path.startsWith(":") && pathParts.length > 0);

        if (match) {
            const currentPart = pathParts[0];
            const displayName = route.name.replace("{}", currentPart);
            const breadcrumb = { name: displayName, path: fullPath };

            if (pathParts.length === 1) {
                return [breadcrumb];
            }

            if (route.subroutes) {
                const subChain = findRouteChain(
                    route.subroutes,
                    pathParts.slice(1),
                    fullPath
                );

                if (subChain) {
                    return [breadcrumb, ...subChain];
                }
            }
        }
    }

    for (const route of routes) {
        if (route.subroutes) {
            const subChain = findRouteChain(route.subroutes, pathParts, `${basePath}/${route.path}`);
            if (subChain) {
                const displayName = route.name;
                const breadcrumb = {
                    name: displayName,
                    path: `${basePath}/${route.path}`.replace(/\/+/g, "/")
                };
                return [breadcrumb, ...subChain];
            }
        }
    }

    return null;
};

export const BreadCrump = () => {
    const [breadCrumps, setBreadCrumps] = useState<Path[]>([]);

    const location = useLocation();

    useEffect(() => {
        const pathParts = location.pathname.split("/").filter(Boolean);
        setBreadCrumps(findRouteChain(routing, pathParts) ?? []);
    }, [location]);


    return <div className="breadcrumb-wrapper">
        {breadCrumps.flatMap((crumb, index) => {
            const isLast = index === breadCrumps.length - 1;

            return (
                <React.Fragment key={crumb.path}>
                    {isLast ? (
                        <span className="breadcrumb-current">{crumb.name}</span>
                    ) : (
                        <NavLink to={crumb.path}>{crumb.name}</NavLink>
                    )}
                    {!isLast && <span className="breadcrumb-separator"> / </span>}
                </React.Fragment>
            );
        })}
    </div>;
}