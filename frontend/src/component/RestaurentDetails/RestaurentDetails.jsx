import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { api } from '../../api';
import { asset } from '../../asset';
import { getToken } from '../../session';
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
                    <div className={`carousel-item ${i === index ? 'active' : ''}`} key={src}>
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

    if (rest === undefined) {
        return <div className="text-center p-5"><img src={asset('images/loader.svg')} alt="Loading" /></div>;
    }
    if (rest === null) {
        return <div className="alert alert-warning">{error || 'Restaurant not found'}</div>;
    }

    return (
        <div className="panel panel-primary">
            <div className="panel-heading">
                <h2>{rest.name}</h2>
            </div>
            <div className="panel-body">
                <Carousel key={rest._id}
                    images={[rest.thumb, 'images/gallery/interior.svg', 'images/gallery/table.svg'].map(asset)} />
                <h3 className="mt-3">{rest.name}</h3>
                <h5>{rest.locality}</h5>
                <h5>{rest.address}</h5>
                <Tabs className="mt-3">
                    <TabList>
                        <Tab>Overview</Tab>
                        <Tab>Contact</Tab>
                    </TabList>
                    <TabPanel>
                        <div>About This Place</div>
                        <br />
                        <div>Cuisine</div>
                        <div>{rest.cuisine.map((c) => c.name).join(' | ')}</div>
                        <div>Cost For 2 : Rs. {rest.cost}</div>
                    </TabPanel>
                    <TabPanel>
                        <div>Contact</div>
                        <br />
                        <div>Phone</div>
                        <div>{rest.contact_number}</div>
                        <div>Locality : {rest.locality}</div>
                    </TabPanel>
                </Tabs>
                <div className="mt-4">
                    <button type="button" className="btn btn-danger btn-lg me-2" onClick={onBack}>Back</button>
                    <button type="button" className="btn btn-success btn-lg" onClick={onClick}>Place Order</button>
                </div>
            </div>
        </div>
    );
};

export default RestaurentDetails;
