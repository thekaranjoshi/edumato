import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { api } from '../../api';
import ListingDisplay from './listingDisplay';
import CostFilter from '../filter/costFilter';
import CuisineFilter from '../filter/cuisineFilter';

const Listing = () => {
    const { id } = useParams();
    const [cuisine, setCuisine] = useState('');
    const [cost, setCost] = useState('');
    const [restListing, setRestListing] = useState(null);
    const [error, setError] = useState('');

    // remembered for the Back button on the details page
    useEffect(() => sessionStorage.setItem('type', id), [id]);

    useEffect(() => {
        let current = true; // ignore answers that arrive after the filters changed
        const [lcost, hcost] = cost ? cost.split(',') : [];
        api.listRestaurants(id, { cuisine, lcost, hcost })
            .then((data) => current && (setRestListing(data), setError('')))
            .catch((err) => current && (setRestListing([]), setError(err.message)));
        return () => { current = false; };
    }, [id, cuisine, cost]);

    return (
        <div className="row">
            <div className="col-md-2">
                <CuisineFilter value={cuisine} onChange={setCuisine} />
                <CostFilter value={cost} onChange={setCost} />
            </div>
            <div className="col-md-10">
                {error && <div className="alert alert-danger">{error}</div>}
                <ListingDisplay restdata={restListing} />
            </div>
        </div>
    );
};

export default Listing;
