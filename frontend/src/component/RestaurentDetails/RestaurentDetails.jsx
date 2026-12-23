import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { api } from '../../api';
import { asset } from '../../asset';
import { getToken } from '../../session';
import { EmptyState, Loading } from '../common/states';
import './details.css';

const Carousel = ({ images }) => {
    const [index, setIndex] = useState(0);
    const move = (step) => setIndex((index + step + images.length) % images.length);

    return (
        <div className="carousel slide details-carousel">
            <div className="carousel-indicators">
                {images.map((src, i) => (
                    <button type="button" key={src} data-bs-target="" className={i === index ? 'active' : ''}
                        aria-label={`Picture ${i + 1}`} onClick={() => setIndex(i)} />
                ))}
            </div>
            <div className="carousel-inner">
                {images.map((src, i) => (
                    // the blurred copy behind the picture fills the sides of the wide frame
                    <div className={`carousel-item ${i === index ? 'active' : ''}`} key={src}
                        style={{ '--slide': `url(${src})` }}>
                        <img src={src} alt="" />
                    </div>
                ))}
            </div>
            <button type="button" className="carousel-control-prev" onClick={() => move(-1)}>
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button type="button" className="carousel-control-next" onClick={() => move(1)}>
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
        </div>
    );
};

const RestaurentDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [rest, setRest] = useState(undefined);
    const [error, setError] = useState('');

    useEffect(() => {
        api.getRestaurant(id).then(setRest).catch((err) => { setError(err.message); setRest(null); });
    }, [id]);

    const onBack = () => {
        const mealid = sessionStorage.getItem('type');
        navigate(mealid ? `/list/${mealid}` : '/');
    };

    const onClick = () => navigate(getToken() ? `/order/${id}` : '/login');

    if (rest === undefined) return <Loading label="Loading restaurant" />;
    if (rest === null) {
        return (
            <EmptyState title={error || 'Restaurant not found'}>
                <Link to="/" className="btn btn-brand">Back to home</Link>
            </EmptyState>
        );
    }

    return (
        <div>
            <button type="button" className="btn btn-link px-0 mb-2" onClick={onBack}>&larr; Back</button>
            <Carousel key={rest._id}
                images={[rest.thumb, 'images/gallery/interior.svg', 'images/gallery/table.svg'].map(asset)} />

            <div className="row g-4 mt-0">
                <div className="col-lg-8">
                    <h1 className="page-title">{rest.name}</h1>
                    <p className="muted mb-2">{rest.locality}, {rest.city_name}</p>
                    <ul className="tags mb-4" aria-label="Cuisine">
                        {rest.cuisine.map((c) => <li key={c.cuisine}>{c.name}</li>)}
                    </ul>

                    <div className="card-surface details-tabs">
                        <Tabs>
                            <TabList>
                                <Tab>Overview</Tab>
                                <Tab>Contact</Tab>
                            </TabList>
                            <TabPanel>
                                <h2 className="card-title-sm">About This Place</h2>
                                <dl className="facts">
                                    <dt>Cuisine</dt>
                                    <dd>{rest.cuisine.map((c) => c.name).join(', ')}</dd>
                                    <dt>Meals</dt>
                                    <dd className="text-capitalize">{rest.type.map((t) => t.name).join(', ')}</dd>
                                    <dt>Cost for two</dt>
                                    <dd>Rs. {rest.cost}</dd>
                                </dl>
                            </TabPanel>
                            <TabPanel>
                                <h2 className="card-title-sm">Contact</h2>
                                <dl className="facts">
                                    <dt>Phone</dt>
                                    <dd>{rest.contact_number}</dd>
                                    <dt>Address</dt>
                                    <dd>{rest.address}</dd>
                                    <dt>Locality</dt>
                                    <dd>{rest.locality}</dd>
                                </dl>
                            </TabPanel>
                        </Tabs>
                    </div>
                </div>

                <div className="col-lg-4 booking-col">
                    <div className="card-surface booking-box">
                        <div className="booking-cost">
                            <div className="muted">Cost for two</div>
                            <div className="booking-price">Rs {rest.cost}</div>
                        </div>
                        <button type="button" className="btn btn-brand btn-lg w-100" onClick={onClick}>Book a table</button>
                        <p className="muted small text-center mt-2 mb-0">
                            {getToken() ? 'For 1 to 4 people' : 'You will be asked to log in first'}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RestaurentDetails;
