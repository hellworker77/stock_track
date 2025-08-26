import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import {App} from "./components/ui/app/App";
import {ModalProvider} from "./components/ui/modal/modalProvider";
import {ToastProvider} from "./utils/toastContext";

const root = ReactDOM.createRoot(
    document.getElementById('root') as HTMLElement
);
root.render(
    <ToastProvider>
        <ModalProvider>
            <App/>
        </ModalProvider>
    </ToastProvider>
);