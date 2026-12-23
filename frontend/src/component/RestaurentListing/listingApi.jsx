import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { api } from '../../api';
import ListingDisplay from './listingDisplay';
import CostFilter from '../filter/costFilter';
import CuisineFilter from '../filter/cuisineFilter';
import './listing.css';

const Listing = () => {
    const { id } = useParams();
    const [meal, setMeal] = useState('');
    const [cuisine, setCuisine] = useState('');
    const [cost, setCost] = useState('');
    const [restListing, setRestListing] = useState(null);
    const [error, setError] = useState('');
    const [showFilters, setShowFilters] = useState(false); // small screens only

    // remembered for the Back button on the details page
    useEffect(() => sessionStorage.setItem('type', id), [id]);

    useEffect(() => {
        api.getMealTypes()
            .then((types) => setMeal(types.find((t) => t.mealtype === Number(id))?.name || ''))
            .catch(() => setMeal(''));
    }, [id]);

    useEffect(() => {
        let current = true; // ignore answers that arrive after the filters changed
        const [lcost, hcost] = cost ? cost.split(',') : [];
        api.listRestaurants(id, { cuisine, lcost, hcost })
            .then((data) => current && (setRestListing(data), setError('')))
            .catch((err) => current && (setRestListing([]), setError(err.message)));
        return () => { current = false; };
    }, [id, cuisine, cost]);

    const active = [cuisine, cost].filter(Boolean).length;
    const clearFilters = () => { setCuisine(''); setCost(''); };
    const title = meal ? `${meal.charAt(0).toUpperCase()}${meal.slice(1)} places` : 'Restaurants';

    return (
        <div>
            <nav className="breadcrumbs" aria-label="Breadcrumb">
                <Link to="/">Home</Link><span>/</span><span>{title}</span>
            </nav>
            <div className="page-head">
                <h1 className="page-title">{title}</h1>
                {restListing && (
                    <span className="muted" role="status">
                        {restListing.length} {restListing.length === 1 ? 'restaurant' : 'restaurants'}
                    </span>
                )}
            </div>
            <div className="row g-3 g-lg-4">
                <aside className="col-lg-3">
                    <button type="button" className="btn btn-outline-brand w-100 d-lg-none" aria-expanded={showFilters}
                        onClick={() => setShowFilters(!showFilters)}>
                        {showFilters ? 'Hide filters' : 'Filters'}{active > 0 && ` (${active})`}
                    </button>
                    <div className={`card-surface filters mt-3 mt-lg-0 ${showFilters ? '' : 'd-none d-lg-block'}`}>
                        <CuisineFilter value={cuisine} onChange={setCuisine} />
                        <CostFilter value={cost} onChange={setCost} />
                        <button type="button" className="btn btn-link p-0" onClick={clearFilters} disabled={!active}>
                            Clear filters
                        </button>
                    </div>
                </aside>
                <section className="col-lg-9">
                    {error && <div className="alert alert-danger">{error}</div>}
                    <ListingDisplay restdata={restListing} onClear={active ? clearFilters : null} />
                </section>
            </div>
        </div>
    );
};

export default Listing;
