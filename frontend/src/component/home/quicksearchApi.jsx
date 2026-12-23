import React, { useEffect, useState } from 'react';
import { api } from '../../api';
import QuickSearchDisplay from './quickSearchDisplay';

const QuickSearch = () => {
    const [mealType, setMealType] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        api.getMealTypes().then(setMealType).catch((err) => { setError(err.message); setMealType([]); });
    }, []);

    return <QuickSearchDisplay mealData={mealType} error={error} />;
};

export default QuickSearch;
