import React, { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router';
import { api } from '../../api';
import { asset } from '../../asset';
import { getName, getToken } from '../../session';
import './orders.css';

const PlaceOrder = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [rest, setRest] = useState(null);
    const [form, setForm] = useState({ phone: '', address: '', person: '1' });
    const [errors, setErrors] = useState({});
    const [busy, setBusy] = useState(false);

    useEffect(() => {
        api.getRestaurant(id)
            .then((data) => (data ? setRest(data) : setErrors({ form: 'Restaurant not found' })))
            .catch((err) => setErrors({ form: err.message }));
    }, [id]);

    if (!getToken()) return <Navigate to="/login" replace />;

    const handleChange = (event) => {
        setForm({ ...form, [event.target.name]: event.target.value });
        setErrors({});
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        const phone = form.phone.trim();
        const found = {};
        if (!/^\+?[0-9 -]{7,20}$/.test(phone) || phone.replace(/\D/g, '').length < 7) {
            found.phone = 'Enter a valid phone number';
        }
        if (form.address.trim().length < 5) found.address = 'Enter your address';
        setErrors(found);
        if (Object.keys(found).length) return;

        setBusy(true);
        try {
            await api.placeOrder({ rest_id: id, phone, address: form.address.trim(), person: Number(form.person) });
            navigate('/vieworder');
        } catch (err) {
            setBusy(false);
            setErrors({ form: err.message });
            if (err.status === 401) navigate('/login');
        }
    };

    const invalid = (name) => (errors[name] ? 'is-invalid' : '');

    return (
        <div>
            <nav className="breadcrumbs" aria-label="Breadcrumb">
                <Link to="/">Home</Link><span>/</span>
                <Link to={`/rest/${id}`}>{rest ? rest.name : 'Restaurant'}</Link><span>/</span>
                <span>Booking</span>
            </nav>
            <div className="page-head">
                <h1 className="page-title">Place Booking</h1>
            </div>

            <div className="row g-4">
                <div className="col-lg-8 order-2 order-lg-1">
                    <form className="card-surface" onSubmit={handleSubmit} noValidate>
                        <div className="row g-3">
                            <div className="col-sm-6">
                                <label className="form-label" htmlFor="rest_name">Restaurant Name</label>
                                <input id="rest_name" type="text" readOnly className="form-control" value={rest?.name || ''} />
                            </div>
                            <div className="col-sm-6">
                                <label className="form-label" htmlFor="name">User Name</label>
                                <input id="name" type="text" readOnly className="form-control" value={getName() || ''} />
                            </div>
                            <div className="col-sm-8">
                                <label className="form-label" htmlFor="phone">Phone</label>
                                <input id="phone" type="tel" name="phone" maxLength="20" autoComplete="tel"
                                    className={`form-control ${invalid('phone')}`} aria-invalid={!!errors.phone}
                                    value={form.phone} onChange={handleChange} />
                                {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
                            </div>
                            <div className="col-sm-4">
                                <label className="form-label" htmlFor="person">No. Of Person</label>
                                <select id="person" name="person" value={form.person} className="form-select"
                                    onChange={handleChange}>
                                    {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n}</option>)}
                                </select>
                            </div>
                            <div className="col-12">
                                <label className="form-label" htmlFor="address">Address</label>
                                <input id="address" type="text" name="address" maxLength="200" autoComplete="street-address"
                                    className={`form-control ${invalid('address')}`} aria-invalid={!!errors.address}
                                    value={form.address} onChange={handleChange} />
                                {errors.address && <div className="invalid-feedback">{errors.address}</div>}
                            </div>
                        </div>
                        {errors.form && <div className="alert alert-danger mt-3 mb-0" role="alert">{errors.form}</div>}
                        <div className="d-flex justify-content-end gap-2 mt-4">
                            <Link to={`/rest/${id}`} className="btn btn-outline-secondary">Cancel</Link>
                            <button type="submit" className="btn btn-brand px-4" disabled={busy || !rest}>
                                {busy ? 'Booking...' : 'Submit'}
                            </button>
                        </div>
                    </form>
                </div>

                <div className="col-lg-4 order-1 order-lg-2">
                    {rest && (
                        <div className="card-surface booking-summary">
                            <img src={asset(rest.thumb)} alt="" />
                            <div>
                                <h2 className="card-title-sm mb-1">{rest.name}</h2>
                                <div className="muted small">{rest.address}</div>
                                <div className="small mt-1">Cost for two: <strong>Rs {rest.cost}</strong></div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PlaceOrder;
