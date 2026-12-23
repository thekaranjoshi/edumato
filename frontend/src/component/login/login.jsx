import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { api, DEMO } from '../../api';
import { DEMO_ACCOUNT } from '../../api/mock';
import { startSession } from '../../session';
import './login.css';

const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Login = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: '', password: '' });
    const [errors, setErrors] = useState({});
    const [busy, setBusy] = useState(false);

    const handleChange = (event) => {
        setForm({ ...form, [event.target.name]: event.target.value });
        setErrors({});
    };

    const login = async (details) => {
        setBusy(true);
        try {
            const { token, user } = await api.login(details);
            startSession(token, user);
            navigate(user.role === 'admin' ? '/admin' : '/');
        } catch (err) {
            setBusy(false);
            setErrors({ form: err.message });
        }
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const found = {};
        if (!validEmail.test(form.email)) found.email = 'Email is not valid!';
        if (form.password.length < 8) found.password = 'Password must be 8 characters long!';
        setErrors(found);
        if (Object.keys(found).length === 0) login(form);
    };

    return (
        <div className="wrapper">
            <div className="form-wrapper">
                <h2>Login</h2>
                <form onSubmit={handleSubmit} noValidate>
                    <div className="email">
                        <label htmlFor="email">Email</label>
                        <input id="email" type="email" name="email" autoComplete="email"
                            value={form.email} onChange={handleChange} />
                        {errors.email && <span className="error">{errors.email}</span>}
                    </div>
                    <div className="password">
                        <label htmlFor="password">Password</label>
                        <input id="password" type="password" name="password" autoComplete="current-password"
                            value={form.password} onChange={handleChange} />
                        {errors.password && <span className="error">{errors.password}</span>}
                    </div>
                    <div className="info">
                        <small>Password must be eight characters in length.</small>
                    </div>
                    {errors.form && <div className="error" role="alert">{errors.form}</div>}
                    <div className="submit">
                        <button type="submit" disabled={busy}>Login</button>
                        {DEMO && (
                            <button type="button" disabled={busy} onClick={() => login(DEMO_ACCOUNT)}>
                                Use demo account
                            </button>
                        )}
                    </div>
                    <h5>
                        <Link to="/register">Don't have an account?</Link>
                    </h5>
                </form>
            </div>
        </div>
    );
};

export default Login;
