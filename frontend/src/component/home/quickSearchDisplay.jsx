import React from 'react';
import { Link } from 'react-router';
import { asset } from '../../asset';
import './quicksearch.css';

const descriptions = {
    breakfast: 'Start your day with exclusive breakfast options',
    lunch: 'Find a good place for your midday meal',
    dinner: 'Places to sit down for the evening',
    snacks: 'Quick bites between meals',
    drinks: 'Juices, sodas, coffee and more',
    nightlife: 'Where to go after dark'
};

const QuickSearch = ({ mealData }) => (
    <div className="quickSearchContainer">
        <p className="quickSearchHeading">Quick Searches</p>
        <p className="quickSearchSubHeading">Discover Restaurants by meal type</p>
        <div className="row g-4">
            {mealData.map((item) => (
                <div className="col-12 col-sm-6 col-lg-4" key={item.mealtype}>
                    <Link to={`/list/${item.mealtype}`} className="tilecontainer">
                        <div className="tileComponent1">
                            <img src={asset(`images/${item.name}.svg`)} className="blockimage" alt="" />
                        </div>
                        <div className="tileComponent2">
                            <div className="componentHeading">{item.name}</div>
                            <div className="componentSubHeading">{descriptions[item.name]}</div>
                        </div>
                    </Link>
                </div>
            ))}
        </div>
    </div>
);

export default QuickSearch;
