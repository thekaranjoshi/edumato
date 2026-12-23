import React from 'react';
import { useNavigate } from 'react-router';
import Search from './search';
import QuickSearch from './quicksearchApi';

const Home = () => {
    const navigate = useNavigate();

    return (
        <div>
            <Search restid={(id) => navigate(`/rest/${id}`)} />
            <QuickSearch />
        </div>
    );
};

export default Home;
