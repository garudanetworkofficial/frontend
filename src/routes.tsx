import { RouteObject } from 'react-router';
import 'react';
import HomePage from './pages/index';
import PlaceholderPage from './pages/placeholder';
import AboutPage from './pages/about';
import LeadershipPage from './pages/leadership';
import PortfolioPage from './pages/portfolio';
import ContactPage from './pages/contact';
// Eager import so renderToString doesn't hit a Suspense boundary on 404 routes
// and abort to client rendering. The prod 404 page is tiny; the dev-tools
// variant stays lazy because it pulls in dev-only code we don't want in
// production bundles.
import ProdNotFoundPage from './pages/_404';

const NotFoundPage = /* Airo standalone 404 */ ProdNotFoundPage;

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />,
  },
  { path: '/about', element: <AboutPage /> },
  { path: '/services', element: <PlaceholderPage /> },
  { path: '/media-network', element: <PlaceholderPage /> },
  { path: '/experience', element: <PlaceholderPage /> },
  { path: '/leadership', element: <LeadershipPage /> },
  { path: '/portfolio', element: <PortfolioPage /> },
  { path: '/contact', element: <ContactPage /> },
  {
    id: 'airo-not-found',
    path: '*',
    element: <NotFoundPage />,
  },
];

// Types for type-safe navigation
export type Path = '/' | '/about' | '/services' | '/media-network' | '/experience' | '/leadership' | '/portfolio' | '/contact';

export type Params = Record<string, string | undefined>;
