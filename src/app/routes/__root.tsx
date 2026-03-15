import { createRootRoute, Outlet } from '@tanstack/react-router';
import { AuthProvider } from '../context/AuthContext';
import '../../styles/fonts.css';

export const Route = createRootRoute({
  component: () => (
    <AuthProvider>
      <Outlet />
    </AuthProvider>
  ),
});
