import { createBrowserRouter } from 'react-router';
import HomePage from './pages/HomePage';
import OfficePage from './pages/OfficePage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminOffices from './pages/admin/AdminOffices';
import AdminInventory from './pages/admin/AdminInventory';
import AdminUsers from './pages/admin/AdminUsers';
import AdminReports from './pages/admin/AdminReports';
import AdminQRGenerator from './pages/admin/AdminQRGenerator';
import AdminLayout from './components/AdminLayout';
import NotFound from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: HomePage,
  },
  {
    path: '/office/:officeId',
    Component: OfficePage,
  },
  {
    path: '/admin',
    Component: AdminLoginPage,
  },
  {
    path: '/admin/dashboard',
    Component: AdminLayout,
    children: [
      {
        index: true,
        Component: AdminDashboard,
      },
      {
        path: 'offices',
        Component: AdminOffices,
      },
      {
        path: 'inventory',
        Component: AdminInventory,
      },
      {
        path: 'users',
        Component: AdminUsers,
      },
      {
        path: 'reports',
        Component: AdminReports,
      },
      {
        path: 'qr-generator',
        Component: AdminQRGenerator,
      },
    ],
  },
  {
    path: '*',
    Component: NotFound,
  },
]);
