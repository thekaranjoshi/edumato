import React, { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router';
import { api } from '../../api';
import { getName, getToken } from '../../session';

const PlaceOrder = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [restName, setRestName] = useState('');
    const [form, setForm] = useState({ phone: '', address: '', person: '1' });
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);

    useEffect(() => {
        api.getRestaurant(id)
            .then((rest) => (rest ? setRestName(rest.name) : setError('Restaurant not found')))
            .catch((err) => setError(err.message));
    }, [id]);

    if (!getToken()) return <Navigate to="/login" replace />;

    const handleChange = (event) => {
        setForm({ ...form, [event.target.name]: event.target.value });
        setError('');
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        const phone = form.phone.trim();
        if (!/^\+?[0-9 -]{7,20}$/.test(phone) || phone.replace(/\D/g, '').length < 7) {
            return setError('Enter a valid phone number');
        }
        if (form.address.trim().length < 5) return setError('Enter your address');
        setBusy(true);
        try {
            await api.placeOrder({ rest_id: id, phone, address: form.address.trim(), person: Number(form.person) });
            navigate('/vieworder');
        } catch (err) {
            setBusy(false);
            setError(err.message);
            if (err.status === 401) navigate('/login');
        }
    };

    return (
        <div className="panel panel-primary">
            <div className="panel-heading">
                <h4>Place Booking</h4>
            </div>
            <form className="panel-body" onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                    <label className="form-label" htmlFor="rest_name">Restaurant Name</label>
                    <input id="rest_name" type="text" readOnly className="form-control" value={restName} />
                </div>
                <div className="form-group">
                    <label className="form-label" htmlFor="name">User Name</label>
                    <input id="name" type="text" readOnly className="form-control" value={getName() || ''} />
                </div>
                <div className="form-group">
                    <label className="form-label" htmlFor="phone">Phone</label>
                    <input id="phone" type="tel" name="phone" maxLength="20" className="form-control"
                        value={form.phone} onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label className="form-label" htmlFor="address">Address</label>
                    <input id="address" type="text" name="address" maxLength="200" className="form-control"
                        value={form.address} onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label className="form-label" htmlFor="person">No. Of Person</label>
                    <select id="person" name="person" value={form.person} className="form-select" onChange={handleChange}>
                        {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n}</option>)}
                    </select>
                </div>
                {error && <div className="alert alert-danger">{error}</div>}
                <Link to={`/rest/${id}`} className="btn btn-danger me-2">Cancel</Link>
                <button type="submit" className="btn btn-success" disabled={busy || !restName}>Submit</button>
            </form>
        </div>
    );
};

export default PlaceOrder;
