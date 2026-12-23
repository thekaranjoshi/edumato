import React, { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router';
import { api } from '../../api';
import { endSession, getToken } from '../../session';
import { Loading } from '../common/states';

const Profile = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!getToken()) return;
        api.getUserInfo().then(setUser).catch((err) => {
            if (err.status === 401) navigate('/login');
            else setError(err.message);
        });
    }, [navigate]);

    if (!getToken()) return <Navigate to="/login" replace />;

    const handleLogout = () => {
        endSession();
        navigate('/login');
    };

    return (
        <div className="mx-auto" style={{ maxWidth: 560 }}>
            <div className="page-head">
                <h1 className="page-title">User Profile</h1>
            </div>
            <div className="card-surface">
                {error && <div className="alert alert-danger">{error}</div>}
                {!user && !error && <Loading />}
                {user && (
                    <>
                        <div className="d-flex align-items-center gap-3 mb-4">
                            <span className="avatar avatar-lg" aria-hidden="true">{user.name.charAt(0)}</span>
                            <h2 className="h4 mb-0 text-break">Hi {user.name}</h2>
                        </div>
                        <dl className="mb-4">
                            <dt className="muted fw-normal">Email</dt>
                            <dd className="text-break">{user.email}</dd>
                            <dt className="muted fw-normal">Role</dt>
                            <dd className="mb-0">{user.role}</dd>
                        </dl>
                    </>
                )}
                <div className="d-flex flex-wrap gap-2">
                    <Link to="/vieworder" className="btn btn-brand">My bookings</Link>
                    <button type="button" className="btn btn-outline-secondary" onClick={handleLogout}>LogOut</button>
                </div>
            </div>
        </div>
    );
};

export default Profile;
