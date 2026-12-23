import React from 'react';
import { Link } from 'react-router';
import { EmptyState, Loading } from '../common/states';
import './orders.css';

const OrderView = ({ orderdata }) => (
    <div>
        <div className="page-head">
            <h1 className="page-title">Booking List</h1>
            {orderdata && orderdata.length > 0 && (
                <span className="muted">{orderdata.length} {orderdata.length === 1 ? 'booking' : 'bookings'}</span>
            )}
        </div>

        {!orderdata && <Loading label="Loading your bookings" />}

        {orderdata && orderdata.length === 0 && (
            <EmptyState title="No bookings yet" text="Pick a restaurant and book a table. It will show up here.">
                <Link to="/" className="btn btn-brand">Browse restaurants</Link>
            </EmptyState>
        )}

        {orderdata && orderdata.length > 0 && (
            <div className="card-surface p-0 overflow-hidden">
                <table className="table table-hover align-middle mb-0 booking-table">
                    <thead>
                        <tr>
                            <th>Booking No.</th>
                            <th>Restaurant</th>
                            <th>Name</th>
                            <th>Phone</th>
                            <th>Guests</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orderdata.map((item) => (
                            <tr key={item._id}>
                                <td data-label="Booking No.">#{item._id}</td>
                                <td data-label="Restaurant"><strong>{item.rest_name}</strong></td>
                                <td data-label="Name">{item.name}</td>
                                <td data-label="Phone">{item.phone}</td>
                                <td data-label="Guests">{item.person}</td>
                                <td data-label="Status"><span className="badge text-bg-success">{item.status}</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        )}
    </div>
);

export default OrderView;
