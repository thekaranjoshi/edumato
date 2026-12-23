import React from 'react';
import { asset } from '../../asset';
import './login.css';

// Shared frame for the login and register forms
const AuthCard = ({ title, children }) => (
    <div className="auth-card">
        <div className="auth-art">
            <img src={asset('images/dinner.svg')} alt="" />
            <p>Find a place you like and book a table.</p>
        </div>
        <div className="auth-form">
            <h2>{title}</h2>
            {children}
        </div>
    </div>
);

export default AuthCard;
