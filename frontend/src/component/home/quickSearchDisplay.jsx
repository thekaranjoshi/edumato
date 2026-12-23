import React from 'react';
import { Link } from 'react-router';
import { asset } from '../../asset';
import { Loading } from '../common/states';
import './quicksearch.css';

const descriptions = {
    breakfast: 'Start your day with exclusive breakfast options',
    lunch: 'Find a good place for your midday meal',
    dinner: 'Places to sit down for the evening',
    snacks: 'Quick bites between meals',
    drinks: 'Juices, sodas, coffee and more',
    nightlife: 'Where to go after dark'
};

const QuickSearch = ({ mealData, error }) => (
    <section className="quick-searches">
        <h2 className="quick-heading">Quick Searches</h2>
        <p className="muted">Discover restaurants by meal type</p>
        {error && <div className="alert alert-danger">{error}</div>}
        {!mealData ? <Loading /> : (
            <div className="row g-3 g-md-4">
                {mealData.map((item) => (
                    <div className="col-12 col-sm-6 col-lg-4" key={item.mealtype}>
                        <Link to={`/list/${item.mealtype}`} className="meal-card hover-lift">
                            <img src={asset(`images/${item.name}.svg`)} alt="" />
                            <div className="meal-card-body">
                                <h3>{item.name}</h3>
                                <p>{descriptions[item.name]}</p>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>
        )}
    </section>
);

export default QuickSearch;
