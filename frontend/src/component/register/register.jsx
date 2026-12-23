import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { api } from '../../api';
import AuthCard from '../login/authCard';

const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const fields = [
    { name: 'fullName', label: 'Full Name', type: 'text', autoComplete: 'name', maxLength: 60 },
    { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
    { name: 'password', label: 'Password', type: 'password', autoComplete: 'new-password',
        hint: 'Password must be eight characters in length.' }
];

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
            navigate('/login', { state: { registered: true } });
        } catch (err) {
            setBusy(false);
            setErrors({ form: err.message });
        }
    };

    return (
        <AuthCard title="Create Account">
            <form onSubmit={handleSubmit} noValidate>
                {fields.map(({ name, label, hint, ...input }) => (
                    <div className="mb-3" key={name}>
                        <label className="form-label" htmlFor={name}>{label}</label>
                        <input id={name} name={name} {...input}
                            className={`form-control ${errors[name] ? 'is-invalid' : ''}`} aria-invalid={!!errors[name]}
                            value={form[name]} onChange={handleChange} />
                        {errors[name] && <div className="invalid-feedback">{errors[name]}</div>}
                        {hint && !errors[name] && <div className="form-text">{hint}</div>}
                    </div>
                ))}
                {errors.form && <div className="alert alert-danger" role="alert">{errors.form}</div>}
                <button type="submit" className="btn btn-brand btn-lg w-100" disabled={busy}>Create</button>
            </form>
            <p className="text-center mt-3 mb-0">
                <Link to="/login">Already have an account?</Link>
            </p>
        </AuthCard>
    );
};

export default Register;
