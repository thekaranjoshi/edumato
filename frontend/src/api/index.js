import http from './http';
import mock from './mock';

export const DEMO = import.meta.env.VITE_DEMO_MODE === 'true';

export const api = DEMO ? mock : http;
