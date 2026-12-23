import React from 'react';
import { Link } from 'react-router';
import { asset } from '../../asset';
import { EmptyState, Loading } from '../common/states';

const ListingDisplay = ({ restdata, onClear }) => {
    if (!restdata) return <Loading label="Loading restaurants" />;

    if (restdata.length === 0) {
        return (
            <EmptyState title="No Data For This Filter" text="Try a different cuisine or price range.">
                {onClear && <button type="button" className="btn btn-brand" onClick={onClear}>Clear filters</button>}
            </EmptyState>
        );
    }

    return (
        <div className="listing">
            {restdata.map((item) => (
                <article className="rest-card hover-lift" key={item._id}>
                    <img className="rest-card-image" src={asset(item.thumb)} alt="" />
                    <div className="rest-card-body">
                        <h2>
                            <Link to={`/rest/${item._id}`} className="rest_name stretched-link">{item.name}</Link>
                        </h2>
                        <div className="rest-card-place">{item.locality}, {item.city_name}</div>
                        <div className="muted small">{item.address}</div>
                        <ul className="tags" aria-label="Cuisine">
                            {item.cuisine.map((c) => <li key={c.cuisine}>{c.name}</li>)}
                        </ul>
                        <div className="rest-card-foot">
                            <span className="muted">Cost for two <strong>Rs {item.cost}</strong></span>
                            <span className="rest-card-more" aria-hidden="true">View details &rarr;</span>
                        </div>
                    </div>
                </article>
            ))}
        </div>
    );
};

export default ListingDisplay;
