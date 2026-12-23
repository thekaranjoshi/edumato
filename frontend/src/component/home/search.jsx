import React, { useEffect, useState } from 'react';
import { api } from '../../api';
import { asset } from '../../asset';
import './search.css';

const Search = ({ restid }) => {
    const [location, setLocation] = useState([]);
    const [city, setCity] = useState('');
    const [restaurents, setRestaurents] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        api.getLocations().then(setLocation).catch((err) => setError(err.message));
    }, []);

    useEffect(() => {
        let current = true; // ignore answers for a city that is no longer selected
        setRestaurents(null);
        if (city) {
            api.getRestaurants({ city })
                .then((data) => current && setRestaurents(data))
                .catch((err) => current && setError(err.message));
        }
        return () => { current = false; };
    }, [city]);

    // one entry per city
    const cities = [...new Map(location.map((item) => [item.city, item.city_name])).entries()];

    const handleRestaurent = (event) => {
        if (event.target.value) restid(event.target.value);
    };

    const placeholder = () => {
        if (!city) return 'Choose a city first';
        if (!restaurents) return 'Loading restaurants...';
        return restaurents.length ? 'Select a restaurant' : 'No restaurants in this city yet';
    };

    return (
        <section className="hero" style={{ '--hero-image': `url(${asset('images/food-wallpaper.svg')})` }}>
            <div className="hero-logo" aria-hidden="true">e!</div>
            <h1>Find the best restaurants, cafes, bars</h1>
            <p>Pick a city to jump to a restaurant, or browse by meal type below.</p>
            <div className="search-box">
                <div className="search-field">
                    <label className="form-label" htmlFor="city">City</label>
                    <select id="city" className="form-select" value={city} onChange={(e) => setCity(e.target.value)}>
                        <option value="">Select a city</option>
                        {cities.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
                    </select>
                </div>
                <div className="search-field">
                    <label className="form-label" htmlFor="restaurant">Restaurant</label>
                    <select id="restaurant" className="form-select" value="" onChange={handleRestaurent}
                        disabled={!restaurents || restaurents.length === 0}>
                        <option value="">{placeholder()}</option>
                        {(restaurents || []).map((item) => (
                            <option key={item._id} value={item._id}>{item.name} | {item.locality}</option>
                        ))}
                    </select>
                </div>
            </div>
            {error && <div className="alert alert-danger mt-3 mb-0">{error}</div>}
        </section>
    );
};

export default Search;
