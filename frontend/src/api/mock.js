// Demo mode: the same functions as http.js, backed by the sample data and localStorage.
// Used for the GitHub Pages showcase, which cannot run a backend. Nothing leaves the browser.
import cities from '../../../database/cities.json';
import mealtypes from '../../../database/mealtypes.json';
import restaurants from '../../../database/restaurants.json';
import { getToken } from '../session';

export const DEMO_ACCOUNT = { email: 'demo@example.com', password: 'demo1234' };

const read = (key) => {
    try { return JSON.parse(localStorage.getItem(`edumato.${key}`)) || []; } catch { return []; }
};
const write = (key, value) => localStorage.setItem(`edumato.${key}`, JSON.stringify(value));

const fail = (message, status = 400) => Object.assign(new Error(message), { status });

async function hash(text) {
    const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, '0')).join('');
}

async function users() {
    const list = read('users');
    if (!list.some((u) => u.email === DEMO_ACCOUNT.email)) {
        list.push({
            _id: 'demo', name: 'Demo User', role: 'User',
            email: DEMO_ACCOUNT.email, password: await hash(DEMO_ACCOUNT.password)
        });
        write('users', list);
    }
    return list;
}

const publicUser = ({ _id, name, email, role }) => ({ _id, name, email, role });

async function currentUser() {
    const user = (await users()).find((u) => `demo-${u._id}` === getToken());
    if (!user) throw fail('Please log in', 401);
    return user;
}

const hasMeal = (restaurant, mealtype) => restaurant.type.some((t) => t.mealtype === Number(mealtype));
const byName = (a, b) => a.name.localeCompare(b.name);

export default {
    getMealTypes: async () => mealtypes,
    getLocations: async () => [...cities, ...read('cities')],
    getRestaurants: async ({ city, mealtype } = {}) =>
        restaurants
            .filter((r) => (!city || r.city === Number(city)) && (!mealtype || hasMeal(r, mealtype)))
            .sort(byName),
    getRestaurant: async (id) => restaurants.find((r) => r._id === id) || null,
    listRestaurants: async (mealtype, { cuisine, lcost, hcost, sort } = {}) =>
        restaurants
            .filter((r) =>
                hasMeal(r, mealtype)
                && (!cuisine || r.cuisine.some((c) => c.cuisine === Number(cuisine)))
                && (!lcost || !hcost || (r.cost >= Number(lcost) && r.cost <= Number(hcost))))
            .sort((a, b) => (Number(sort) === 1 ? a.cost - b.cost : b.cost - a.cost)),

    register: async ({ name, email, password }) => {
        const list = await users();
        const address = email.trim().toLowerCase();
        if (list.some((u) => u.email === address)) throw fail('That email is already registered', 409);
        list.push({
            _id: crypto.randomUUID(), name: name.trim(), email: address,
            password: await hash(password), role: 'User'
        });
        write('users', list);
    },
    login: async ({ email, password }) => {
        const digest = await hash(password);
        const user = (await users()).find((u) => u.email === email.trim().toLowerCase() && u.password === digest);
        if (!user) throw fail('Wrong email or password', 401);
        return { auth: true, token: `demo-${user._id}`, user: publicUser(user) };
    },
    getUserInfo: async () => publicUser(await currentUser()),

    placeOrder: async ({ rest_id, phone, address, person }) => {
        const user = await currentUser();
        const restaurant = restaurants.find((r) => r._id === rest_id);
        if (!restaurant) throw fail('Restaurant not found', 404);
        const orders = read('orders');
        const order = {
            _id: orders.reduce((max, o) => Math.max(max, o._id), 0) + 1,
            userId: user._id, rest_id, rest_name: restaurant.name, name: user.name,
            phone, address, person: Number(person), status: 'Placed'
        };
        write('orders', [...orders, order]);
        return order;
    },
    getOrders: async () => {
        const user = await currentUser();
        return read('orders').filter((o) => o.userId === user._id).reverse();
    },

    addCity: async (body) => {
        if ((await currentUser()).role !== 'admin') throw fail('Admins only', 403);
        write('cities', [...read('cities'), { _id: Date.now(), ...body }]);
    }
};
