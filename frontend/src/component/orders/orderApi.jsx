import React, { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router';
import { api } from '../../api';
import { getToken } from '../../session';
import OrderView from './orderDisplay';

const Booking = () => {
    const navigate = useNavigate();
    const [booking, setBooking] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!getToken()) return;
        api.getOrders().then(setBooking).catch((err) => {
            if (err.status === 401) navigate('/login');
            else setError(err.message);
        });
    }, [navigate]);

    if (!getToken()) return <Navigate to="/login" replace />;
    if (error) return <div className="alert alert-danger">{error}</div>;

    return <OrderView orderdata={booking} />;
};

export default Booking;
