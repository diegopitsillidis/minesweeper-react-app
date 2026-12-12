import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { GameWithHooks } from './modules/GameWithHooks';
import { reportHeight } from './modules/embed/reportHeight';

let framed = true;
try {
    framed = window.self !== window.top;
} catch {
    // reading window.top across origins throws, which also means we are framed
}
if (framed) {
    document.documentElement.classList.add('embedded');
}

const container = document.getElementById('root') as HTMLElement;
const root = ReactDOM.createRoot(container);
root.render(
    <GameWithHooks />
);

reportHeight(container);
