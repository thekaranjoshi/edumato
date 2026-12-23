// Calls the Express backend.
import { getToken, endSession } from '../session';

const BASE = import.meta.env.VITE_API_URL || 'http://localhost:8900';

async function request(path, { method = 'GET', body } = {}) {
    const headers = { Accept: 'application/json' };
    if (body) headers['Content-Type'] = 'application/json';
    if (getToken()) headers['x-access-token'] = getToken();

    let res;
    try {
        res = await fetch(`${BASE}${path}`, { method, headers, body: body && JSON.stringify(body) });
    } catch {
        throw Object.assign(new Error('Cannot reach the server. Is the backend running?'), { status: 0 });
    }

    const raw = await res.text();
    let data = raw;
    try { data = JSON.parse(raw); } catch { /* plain text response */ }

    if (!res.ok) {
        if (res.status === 401 && path !== '/login') endSession();
        const message = (data && data.message) || (typeof data === 'string' && data) || 'Request failed';
        throw Object.assign(new Error(message), { status: res.status });
    }
    return data;
}

const query = (params) => {
    const search = new URLSearchParams(
        Object.entries(params).filter(([, value]) => value !== '' && value !== undefined)
    ).toString();
    return search ? `?${search}` : '';
};

export default {
    getMealTypes: () => request('/mealtype'),
    getLocations: () => request('/location'),
    getRestaurants: (params = {}) => request(`/restaurant${query(params)}`),
    getRestaurant: async (id) => (await request(`/restaurantDetails/${encodeURIComponent(id)}`))[0] || null,
    listRestaurants: (mealtype, filters = {}) =>
        request(`/restaurantlist/${encodeURIComponent(mealtype)}${query(filters)}`),
    register: (body) => request('/register', { method: 'POST', body }),
    login: (body) => request('/login', { method: 'POST', body }),
    getUserInfo: () => request('/userInfo'),
    placeOrder: (body) => request('/placeorder', { method: 'POST', body }),
    getOrders: () => request('/orders'),
    addCity: (body) => request('/addcity', { method: 'POST', body })
};
