import { createFileRoute } from '@tanstack/react-router';
import VendorDetail from '../pages/VendorDetail';

export const Route = createFileRoute('/vendors/$id')({
  component: VendorDetail,
});
