import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import './index.css';
import {createBrowserRouter, RouterProvider} from 'react-router-dom';
import Home from './Pages/Home.jsx';
import CreateTask from './Pages/CreateTask.jsx';
import {ToastContainer} from 'react-toastify';

const router = createBrowserRouter([
  {path: '/home', element: <Home />},
  {path: '/create', element: <CreateTask />},
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
    <ToastContainer position="top-right" />
  </StrictMode>,
);
