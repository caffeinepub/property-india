import { createRouter, createRoute, createRootRoute, RouterProvider, Outlet } from '@tanstack/react-router';
import { ThemeProvider } from 'next-themes';
import Layout from './components/Layout';
import Home from './pages/Home';
import Properties from './pages/Properties';
import PropertyDetails from './pages/PropertyDetails';
import Testimonials from './pages/Testimonials';
import Locations from './pages/Locations';
import AdminTestimonials from './pages/AdminTestimonials';
import AdminLocations from './pages/AdminLocations';
import { Toaster } from '@/components/ui/sonner';

const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Outlet />
    </Layout>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home,
});

const propertiesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/properties',
  component: Properties,
});

const propertyDetailsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/properties/$id',
  component: PropertyDetails,
});

const testimonialsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/testimonials',
  component: Testimonials,
});

const locationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/locations',
  component: Locations,
});

const adminTestimonialsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/testimonials',
  component: AdminTestimonials,
});

const adminLocationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/locations',
  component: AdminLocations,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  propertiesRoute,
  propertyDetailsRoute,
  testimonialsRoute,
  locationsRoute,
  adminTestimonialsRoute,
  adminLocationsRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <RouterProvider router={router} />
      <Toaster />
    </ThemeProvider>
  );
}

export default App;
