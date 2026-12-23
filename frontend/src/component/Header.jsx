import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { getName, getToken } from '../session';

// useLocation re-renders the header on every navigation, so login and logout show at once
const Header = () => {
    const { pathname } = useLocation();
    const [openOn, setOpenOn] = useState(null); // page on which the mobile menu was opened
    const open = openOn === pathname;

    const item = (to, label) => (
        <li className="nav-item">
            <NavLink to={to} end className="nav-link" onClick={() => setOpenOn(null)}>{label}</NavLink>
        </li>
    );

    return (
        <nav className="navbar navbar-expand-md navbar-dark bg-dark rounded mb-2">
            <div className="container-fluid">
                <Link to="/" className="navbar-brand">Edumato</Link>
                <button type="button" className="navbar-toggler" aria-label="Toggle menu" aria-expanded={open}
                    onClick={() => setOpenOn(open ? null : pathname)}>
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className={`collapse navbar-collapse ${open ? 'show' : ''}`}>
                    <ul className="navbar-nav me-auto">
                        {item('/', 'Home')}
                        {item('/vieworder', 'Booking')}
                    </ul>
                    <ul className="navbar-nav">
                        {getToken() ? (
                            <>
                                <li className="nav-item"><span className="nav-link me-md-3">Welcome {getName()}</span></li>
                                {item('/profile', 'Profile')}
                            </>
                        ) : (
                            <>
                                {item('/register', 'Sign Up')}
                                {item('/login', 'Login')}
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Header;
