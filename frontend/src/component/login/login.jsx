import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { api, DEMO } from '../../api';
import { DEMO_ACCOUNT } from '../../api/mock';
import { startSession } from '../../session';
import AuthCard from './authCard';

const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Login = () => {
    const navigate = useNavigate();
    const registered = useLocation().state?.registered;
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
        <AuthCard title="Login">
            {registered && !errors.form && (
                <div className="alert alert-success" role="status">Account created. Log in to continue.</div>
            )}
            <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                    <label className="form-label" htmlFor="email">Email</label>
                    <input id="email" type="email" name="email" autoComplete="email"
                        className={`form-control ${errors.email ? 'is-invalid' : ''}`} aria-invalid={!!errors.email}
                        value={form.email} onChange={handleChange} />
                    {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>
                <div className="mb-3">
                    <label className="form-label" htmlFor="password">Password</label>
                    <input id="password" type="password" name="password" autoComplete="current-password"
                        className={`form-control ${errors.password ? 'is-invalid' : ''}`} aria-invalid={!!errors.password}
                        value={form.password} onChange={handleChange} />
                    {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                </div>
                {errors.form && <div className="alert alert-danger" role="alert">{errors.form}</div>}
                <button type="submit" className="btn btn-brand btn-lg w-100" disabled={busy}>Login</button>
                {DEMO && (
                    <button type="button" className="btn btn-outline-brand w-100 mt-2" disabled={busy}
                        onClick={() => login(DEMO_ACCOUNT)}>
                        Use demo account
                    </button>
                )}
            </form>
            <p className="text-center mt-3 mb-0">
                <Link to="/register">Don't have an account?</Link>
            </p>
        </AuthCard>
    );
};

export default Login;
