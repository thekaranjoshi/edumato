import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { asset } from '../asset';
import { getName, getToken } from '../session';

// useLocation re-renders the header on every navigation, so login and logout show at once
const Header = () => {
    const { pathname } = useLocation();
    const [open, setOpen] = useState(false); // mobile menu

    useEffect(() => setOpen(false), [pathname]);

    const item = (to, label) => (
        <li className="nav-item">
            <NavLink to={to} end className="nav-link" onClick={() => setOpen(false)}>{label}</NavLink>
        </li>
    );

    return (
        <header className="site-header">
            <nav className="navbar navbar-expand-md">
                <div className="container">
                    <Link to="/" className="navbar-brand brand">
                        <img src={asset('favicon.svg')} alt="" />
                        Edumato
                    </Link>
                    <button type="button" className="navbar-toggler" aria-label="Toggle menu" aria-expanded={open}
                        onClick={() => setOpen(!open)}>
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className={`collapse navbar-collapse ${open ? 'show' : ''}`}>
                        <ul className="navbar-nav me-auto">
                            {item('/', 'Home')}
                            {item('/vieworder', 'Booking')}
                        </ul>
                        <ul className="navbar-nav align-items-md-center gap-md-2">
                            {getToken() ? (
                                <>
                                    <li className="nav-item d-flex align-items-center py-2 py-md-0">
                                        <span className="avatar" aria-hidden="true">{(getName() || '?').charAt(0)}</span>
                                        <span>Welcome {getName()}</span>
                                    </li>
                                    {item('/profile', 'Profile')}
                                </>
                            ) : (
                                <>
                                    {item('/login', 'Login')}
                                    <li className="nav-item">
                                        <Link to="/register" className="btn btn-brand btn-sm my-1">Sign Up</Link>
                                    </li>
                                </>
                            )}
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Header;
