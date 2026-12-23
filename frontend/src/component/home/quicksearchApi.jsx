import React, { useEffect, useState } from 'react';
import { api } from '../../api';
import QuickSearchDisplay from './quickSearchDisplay';

const QuickSearch = () => {
    const [mealType, setMealType] = useState([]);

    useEffect(() => {
        api.getMealTypes().then(setMealType).catch(() => setMealType([]));
    }, []);

    return <QuickSearchDisplay mealData={mealType} />;
};

export default QuickSearch;
