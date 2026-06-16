import { lazy } from 'react';

const HomePage = lazy(() => import('@/pages/Home'));
const AboutPage = lazy(() => import('@/pages/About'));

export { HomePage, AboutPage };
