import React, { useState } from 'react';
import { Navigate } from 'react-router';
import { api } from '../../api';
import { getRole, getToken } from '../../session';

const fields = [
    ['name', 'Name of the area'], ['city_name', 'City Name'], ['city', 'City code (number)'],
    ['area', 'Area code (number)'], ['country_name', 'Country name']
];
const empty = Object.fromEntries(fields.map(([name]) => [name, '']));

const Admin = () => {
    const [city, setCity] = useState(empty);
    const [status, setStatus] = useState(null);

    // convenience only: the server checks the admin role on every request
    if (!getToken() || getRole() !== 'admin') return <Navigate to="/login" replace />;

    const handleChange = (event) => setCity({ ...city, [event.target.name]: event.target.value });

    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            await api.addCity({ ...city, city: Number(city.city), area: Number(city.area) });
            setCity(empty);
            setStatus({ type: 'success', text: 'City added' });
        } catch (err) {
            setStatus({ type: 'danger', text: err.message });
        }
    };

    return (
        <div className="mx-auto" style={{ maxWidth: 640 }}>
            <div className="page-head">
                <h1 className="page-title">Add City</h1>
                <span className="muted">Admin</span>
            </div>
            <form className="card-surface" onSubmit={handleSubmit}>
                <div className="row g-3">
                    {fields.map(([name, label]) => (
                        <div className="col-sm-6" key={name}>
                            <label className="form-label" htmlFor={name}>{label}</label>
                            <input id={name} type="text" name={name} required className="form-control"
                                value={city[name]} onChange={handleChange} />
                        </div>
                    ))}
                </div>
                {status && <div className={`alert alert-${status.type} mt-3 mb-0`} role="status">{status.text}</div>}
                <button type="submit" className="btn btn-brand mt-4">Submit</button>
            </form>
        </div>
    );
};

export default Admin;
