import { createBrowserRouter } from 'react-router';

import { HomePage, AboutPage } from '@/app/routes.ts';
import { Layout } from '@/app/layouts/Layout.tsx';

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: '/',
        element: <HomePage />,
      },
      {
        path: '/about',
        element: <AboutPage />,
      },
    ],
  },
]);
