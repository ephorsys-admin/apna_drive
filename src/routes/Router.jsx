import { createBrowserRouter } from 'react-router-dom'
import Layout from './Layout'
import PageNotFound from '../helpers/PageNotFound'
import Home from '../pages/Home'
import Contact from '../pages/Contact'
import About from '../pages/About'
import Cars from '../pages/Cars'
import Bikes from '../pages/Bikes'
import CarDetails from '../pages/CarDetails'
import FAQ from '../pages/FAQ'
import LocationDetail from '../pages/LocationDetail'



const Router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            { path: '/', element: <Home /> },
            { path: '/contact', element: <Contact /> },
            { path: '/about', element: <About /> },
            { path: '/cars', element: <Cars /> },
            { path: '/cars/:id', element: <CarDetails /> },
            { path: '/car-rental/:slug', element: <LocationDetail /> },
            { path: '/best-car-rental/:slug', element: <LocationDetail isBest /> },
            { path: '/location/:slug', element: <LocationDetail /> },
            { path: '/bike', element: <Bikes /> },
            { path: '/faq', element: <FAQ /> },
            
            { path: '/*', element: <PageNotFound /> },
        ]
    }
])

export default Router