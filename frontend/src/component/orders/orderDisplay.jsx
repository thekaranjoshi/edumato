import React from 'react';

const OrderView = ({ orderdata }) => (
    <div>
        <h3 className="text-center">Booking List</h3>
        <div className="table-responsive">
            <table className="table">
                <thead>
                    <tr>
                        <th>Order Id</th>
                        <th>Restaurant</th>
                        <th>Name</th>
                        <th>Phone</th>
                        <th>Person</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {orderdata.map((item) => (
                        <tr key={item._id}>
                            <td>{item._id}</td>
                            <td>{item.rest_name}</td>
                            <td>{item.name}</td>
                            <td>{item.phone}</td>
                            <td>{item.person}</td>
                            <td>{item.status}</td>
                        </tr>
                    ))}
                    {orderdata.length === 0 && (
                        <tr><td colSpan="6" className="text-center text-muted">No bookings yet</td></tr>
                    )}
                </tbody>
            </table>
        </div>
    </div>
);

export default OrderView;
