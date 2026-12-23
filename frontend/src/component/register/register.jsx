import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { api } from '../../api';
import '../login/login.css';

const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Register = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({ fullName: '', email: '', password: '' });
    const [errors, setErrors] = useState({});
    const [busy, setBusy] = useState(false);

    const handleChange = (event) => {
        setForm({ ...form, [event.target.name]: event.target.value });
        setErrors({});
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        const found = {};
        if (form.fullName.trim().length < 2) found.fullName = 'Enter your full name';
        if (!validEmail.test(form.email)) found.email = 'Email is not valid!';
        if (form.password.length < 8) found.password = 'Password must be 8 characters long!';
        setErrors(found);
        if (Object.keys(found).length) return;

        setBusy(true);
        try {
            await api.register({ name: form.fullName, email: form.email, password: form.password });
            navigate('/login');
        } catch (err) {
            setBusy(false);
            setErrors({ form: err.message });
        }
    };

    return (
        <div className="wrapper">
            <div className="form-wrapper">
                <h2>Create Account</h2>
                <form onSubmit={handleSubmit} noValidate>
                    <div className="fullName">
                        <label htmlFor="fullName">Full Name</label>
                        <input id="fullName" type="text" name="fullName" autoComplete="name" maxLength="60"
                            value={form.fullName} onChange={handleChange} />
                        {errors.fullName && <span className="error">{errors.fullName}</span>}
                    </div>
                    <div className="email">
                        <label htmlFor="email">Email</label>
                        <input id="email" type="email" name="email" autoComplete="email"
                            value={form.email} onChange={handleChange} />
                        {errors.email && <span className="error">{errors.email}</span>}
                    </div>
                    <div className="password">
                        <label htmlFor="password">Password</label>
                        <input id="password" type="password" name="password" autoComplete="new-password"
                            value={form.password} onChange={handleChange} />
                        {errors.password && <span className="error">{errors.password}</span>}
                    </div>
                    <div className="info">
                        <small>Password must be eight characters in length.</small>
                    </div>
                    {errors.form && <div className="error" role="alert">{errors.form}</div>}
                    <div className="submit">
                        <button type="submit" disabled={busy}>Create</button>
                    </div>
                    <h5>
                        <Link to="/login">Already have an account?</Link>
                    </h5>
                </form>
            </div>
        </div>
    );
};

export default Register;
