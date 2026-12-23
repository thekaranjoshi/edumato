import React from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import './app.css';
import Routing from './component/Routing';

createRoot(document.getElementById('root')).render(<Routing />);
