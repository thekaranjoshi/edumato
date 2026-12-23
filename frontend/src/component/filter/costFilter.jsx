import React from 'react';

const ranges = [['', 'All'], ['100,300', '100-300'], ['301,500', '301-500'], ['501,1000', '501-1000']];

const CostFilter = ({ value, onChange }) => (
    <fieldset className="filter-group">
        <legend>Cost For Two</legend>
        {ranges.map(([range, label]) => (
            <label className="filter-option" key={label}>
                <input type="radio" className="form-check-input" name="range"
                    checked={value === range} onChange={() => onChange(range)} />
                {label}
            </label>
        ))}
    </fieldset>
);

export default CostFilter;
