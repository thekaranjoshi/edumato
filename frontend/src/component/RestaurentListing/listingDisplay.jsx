import React from 'react';
import { Link } from 'react-router';
import { asset } from '../../asset';
import './listing.css';

const ListingDisplay = ({ restdata }) => {
    if (!restdata) {
        return <div className="text-center p-5"><img src={asset('images/loader.svg')} alt="Loading" /></div>;
    }
    if (restdata.length === 0) {
        return <h3 className="text-center main-heading">No Data For This Filter</h3>;
    }
    return (
        <div className="listing">
            {restdata.map((item) => (
                <div className="Item" key={item._id}>
                    <div className="d-flex gap-3">
                        <img className="Image" src={asset(item.thumb)} alt="" />
                        <div>
                            <Link to={`/rest/${item._id}`} className="rest_name">{item.name}</Link>
                            <div className="city_name">{item.city_name}</div>
                            <div className="address-text">{item.locality}</div>
                            <div className="address-text">{item.address}</div>
                        </div>
                    </div>
                    <hr />
                    <div className="row">
                        <div className="col-5 col-md-3 CUISINES-COST-FOR-TWO">Cuisine Type</div>
                        <div className="col-7 col-md-9 Bakery-700">{item.cuisine.map((c) => c.name).join(', ')}</div>
                        <div className="col-5 col-md-3 CUISINES-COST-FOR-TWO">Cost For Two</div>
                        <div className="col-7 col-md-9 Bakery-700">Rs {item.cost}</div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ListingDisplay;
