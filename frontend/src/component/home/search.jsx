import React, { useEffect, useState } from 'react';
import { api } from '../../api';
import './search.css';

const Search = ({ restid }) => {
    const [location, setLocation] = useState([]);
    const [restaurents, setRestaurents] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        api.getLocations().then(setLocation).catch((err) => setError(err.message));
    }, []);

    // one entry per city
    const cities = [...new Map(location.map((item) => [item.city, item.city_name])).entries()];

    const handleCity = (event) => {
        const city = event.target.value;
        setRestaurents([]);
        if (city) api.getRestaurants({ city }).then(setRestaurents).catch((err) => setError(err.message));
    };

    const handleRestaurent = (event) => {
        if (event.target.value) restid(event.target.value);
    };

    return (
        <div className="imageContainer"
            style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/food-wallpaper.svg)` }}>
            <div id="logo">e!</div>
            <div className="heading">Find the best restaurants, cafes, bars</div>
            <div className="locationSelector">
                <select className="locationDropDown" aria-label="Select city" onChange={handleCity}>
                    <option value="">------Select City------</option>
                    {cities.map(([city, name]) => <option key={city} value={city}>{name}</option>)}
                </select>
                <select className="locationDropDown" aria-label="Select restaurant" value="" onChange={handleRestaurent}>
                    <option value="">------Select Restaurant------</option>
                    {restaurents.map((item) => (
                        <option key={item._id} value={item._id}>{item.name} | {item.locality}</option>
                    ))}
                </select>
            </div>
            {error && <div className="alert alert-danger text-center">{error}</div>}
        </div>
    );
};

export default Search;
