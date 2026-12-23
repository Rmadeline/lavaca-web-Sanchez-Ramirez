import type { ReactNode } from 'react';
import './DashboardLayout.scss';

export function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="dashboard-layout">
      <header className="dashboard-layout__header">
        <strong>LaVaca</strong>
      </header>
      <main className="dashboard-layout__main container">{children}</main>
    </div>
  );
}
