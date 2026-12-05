import { createBrowserRouter } from 'react-router-dom'
import DashboardPage from '../features/dashboard/DashboardPage.jsx'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <DashboardPage />,
  },
  {
    path: '*',
    element: <DashboardPage />,
  },
])
