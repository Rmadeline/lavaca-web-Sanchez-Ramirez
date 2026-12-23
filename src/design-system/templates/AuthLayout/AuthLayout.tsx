import type { ReactNode } from 'react';
import './AuthLayout.scss';

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="auth-layout">
      <main className="auth-layout__card">{children}</main>
    </div>
  );
}
