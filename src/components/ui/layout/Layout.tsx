import {BreadCrump} from "../breadcrumb/BreadCrump";
import {Outlet} from "react-router-dom";
import {Side} from "../side/Side";
import {Nav} from "../nav/Nav";
import React from "react";

export const Layout = () => {
    return (
        <div className="flex flex-col min-h-screen">
            <Nav />

            <div className="flex flex-1">
                <Side />

                <main className="flex-1 p-6 bg-gray-50">
                    <BreadCrump />
                    <Outlet />
                </main>
            </div>
        </div>
    );
};