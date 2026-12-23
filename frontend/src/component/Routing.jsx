import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';
import { DEMO } from '../api';
import Home from './home/home';
import Header from './Header';
import ListingApi from './RestaurentListing/listingApi';
import RestaurentDetails from './RestaurentDetails/RestaurentDetails';
import Form from './orders/forms';
import Order from './orders/orderApi';
import Login from './login/login';
import Register from './register/register';
import ProfileComponent from './login/profile';
import Admin from './admin/admin';

const Routing = () => (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
        <div>
            <Header />
            {DEMO && <div className="demo-note">Demo mode: data stays in your browser</div>}
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/list/:id" element={<ListingApi />} />
                <Route path="/rest/:id" element={<RestaurentDetails />} />
                <Route path="/order/:id" element={<Form />} />
                <Route path="/vieworder" element={<Order />} />
                <Route path="/profile" element={<ProfileComponent />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="*" element={<Home />} />
            </Routes>
        </div>
    </BrowserRouter>
);

export default Routing;
