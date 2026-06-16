import { Outlet } from 'react-router';
import { Header } from '@/shared/ui/Header';

import './Layout.css';

export function Layout() {
  return (
    <div className="layout">
      <Header />
      <main className="layout__main">
        <Outlet />
      </main>
    </div>
  );
}
