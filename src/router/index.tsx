import type { ReactElement } from 'react';
import { Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { AppLayout } from '@/components/layout/AppLayout';
import { AboutPage } from '@/pages/AboutPage';
import { CreateMoviePage } from '@/pages/CreateMoviePage';
import { FavoritesPage } from '@/pages/FavoritesPage';
import { LoginPage } from '@/pages/LoginPage';
import { MovieDetailsPage } from '@/pages/MovieDetailsPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { SearchPage } from '@/pages/SearchPage';

interface AppRouteConfig {
  element: ReactElement;
  index?: boolean;
  path?: string;
  requiresAuth?: boolean;
}

const publicRoutes: AppRouteConfig[] = [
  {
    path: 'login',
    element: <LoginPage />
  }
];

const layoutRoutes: AppRouteConfig[] = [
  {
    index: true,
    element: <SearchPage />
  },
  {
    path: 'movies/:id',
    element: <MovieDetailsPage />
  },
  {
    path: 'favorites',
    element: <FavoritesPage />,
    requiresAuth: true
  },
  {
    path: 'create',
    element: <CreateMoviePage />,
    requiresAuth: true
  },
  {
    path: 'about',
    element: <AboutPage />
  },
  {
    path: '*',
    element: <NotFoundPage />
  }
];

function withGuard(route: AppRouteConfig) {
  return route.requiresAuth ? <ProtectedRoute>{route.element}</ProtectedRoute> : route.element;
}

function renderRoutes(routes: AppRouteConfig[], indexKey: string) {
  return routes.map((route) =>
    route.index ? (
      <Route key={indexKey} index element={withGuard(route)} />
    ) : (
      <Route key={route.path} path={route.path} element={withGuard(route)} />
    )
  );
}

export function AppRouter() {
  return (
    <Routes>
      {renderRoutes(publicRoutes, 'public-index')}
      <Route element={<AppLayout />}>{renderRoutes(layoutRoutes, 'layout-index')}</Route>
    </Routes>
  );
}
