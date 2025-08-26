import {NavLink, useLocation, useNavigate} from "react-router-dom";
import {useEffect, useMemo} from "react";
import {routing} from "../../../utils/routing";

export const Side = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const { basePath, subroutines } = useMemo(() => {
        const segments = location.pathname.split("/").filter(Boolean);
        const base = segments[0] ?? "";
        const subs = routing.find((x) => x.path === base)?.subroutes ?? [];
        return { basePath: base, subroutines: subs };
    }, [location.pathname]);

    useEffect(() => {
        const segments = location.pathname.split("/").filter(Boolean);
        if (subroutines.length > 0 && segments.length === 1) {
            navigate(`/${basePath}/${subroutines[0].path}`, { replace: true });
        }
    }, [subroutines, basePath, location.pathname, navigate]);

    return (
        <aside className="w-64 bg-gray-100 h-full p-4 border-r shadow-sm">
            <nav className="space-y-2">
                {subroutines.map((subroutine) => (
                    <NavLink
                        key={subroutine.path}
                        to={`/${basePath}/${subroutine.path}`}
                        className={({ isActive }) =>
                            `block px-4 py-2 rounded-md font-medium transition-colors ${
                                isActive
                                    ? 'bg-blue-100 text-blue-700'
                                    : 'text-gray-700 hover:bg-gray-200'
                            }`
                        }
                    >
                        {subroutine.name}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
};