import React from 'react';

const ranges = [['', 'All'], ['100,300', '100-300'], ['301,500', '301-500'], ['501,1000', '501-1000']];

const CostFilter = ({ value, onChange }) => (
    <fieldset className="mt-3">
        <legend className="fs-6 text-center border-bottom pb-2">Cost For Two</legend>
        {ranges.map(([range, label]) => (
            <label className="d-block" key={label}>
                <input type="radio" className="form-check-input me-2" name="range"
                    checked={value === range} onChange={() => onChange(range)} />
                {label}
            </label>
        ))}
    </fieldset>
);

export default CostFilter;
