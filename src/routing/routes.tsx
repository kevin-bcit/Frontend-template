import { createBrowserRouter } from 'react-router-dom'
import Login from '../Login'
import Dashboard from '../Dashboard'


const router = createBrowserRouter([
    { path: '/', element: <Login/>},
    { path: '/login', element: <Login/>},
    { path: '/dashboard', element: <Dashboard/>}

])

export default router