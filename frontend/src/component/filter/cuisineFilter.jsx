import React from 'react';

const cuisines = [
    ['', 'All'], ['1', 'North Indian'], ['2', 'South Indian'],
    ['3', 'Chinese'], ['4', 'Fast Food'], ['5', 'Street Food']
];

const CuisineFilter = ({ value, onChange }) => (
    <fieldset className="filter-group">
        <legend>Cuisine</legend>
        {cuisines.map(([id, label]) => (
            <label className="filter-option" key={label}>
                <input type="radio" className="form-check-input" name="cuisine"
                    checked={value === id} onChange={() => onChange(id)} />
                {label}
            </label>
        ))}
    </fieldset>
);

export default CuisineFilter;
