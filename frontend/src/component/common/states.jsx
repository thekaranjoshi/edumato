import React from 'react';
import { asset } from '../../asset';

export const Loading = ({ label = 'Loading' }) => (
    <div className="state" role="status">
        <img src={asset('images/loader.svg')} alt="" />
        <div className="muted mt-2">{label}</div>
    </div>
);

export const EmptyState = ({ title, text, children }) => (
    <div className="state card-surface">
        <h2>{title}</h2>
        {text && <p className="muted">{text}</p>}
        {children}
    </div>
);
