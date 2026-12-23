import React, { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router';
import { api } from '../../api';
import { endSession, getToken } from '../../session';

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
        <div className="panel panel-primary">
            <div className="panel-heading">
                <h3>User Profile</h3>
            </div>
            <div className="panel-body">
                {error && <div className="alert alert-danger">{error}</div>}
                {user && (
                    <>
                        <h2>Hi {user.name}</h2>
                        <h5>Your Email id is {user.email}</h5>
                        <h5>Your Role is {user.role}</h5>
                    </>
                )}
                <button type="button" className="btn btn-danger mt-3" onClick={handleLogout}>LogOut</button>
            </div>
        </div>
    );
};

export default Profile;
