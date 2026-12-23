import React from 'react';

const cuisines = [
    ['', 'All'], ['1', 'North Indian'], ['2', 'South Indian'],
    ['3', 'Chinese'], ['4', 'Fast Food'], ['5', 'Street Food']
];

const CuisineFilter = ({ value, onChange }) => (
    <fieldset>
        <legend className="fs-6 text-center border-bottom pb-2">Cuisine</legend>
        {cuisines.map(([id, label]) => (
            <label className="d-block" key={label}>
                <input type="radio" className="form-check-input me-2" name="cuisine"
                    checked={value === id} onChange={() => onChange(id)} />
                {label}
            </label>
        ))}
    </fieldset>
);

export default CuisineFilter;
