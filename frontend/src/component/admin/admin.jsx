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
        <div className="panel panel-primary">
            <div className="panel-heading">
                <h4>Add City</h4>
            </div>
            <form className="panel-body" onSubmit={handleSubmit}>
                {fields.map(([name, label]) => (
                    <div className="form-group" key={name}>
                        <label className="form-label" htmlFor={name}>{label}</label>
                        <input id={name} type="text" name={name} required className="form-control"
                            value={city[name]} onChange={handleChange} />
                    </div>
                ))}
                {status && <div className={`alert alert-${status.type}`}>{status.text}</div>}
                <button type="submit" className="btn btn-success">Submit</button>
            </form>
        </div>
    );
};

export default Admin;
