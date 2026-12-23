import { useState } from 'react';
import { AuthPage } from './modules/auth/AuthPage';
import { PerfilPage } from './modules/perfil/PerfilPage';
import { Button } from './design-system/atoms/Button/Button';

export function App() {
  const [view, setView] = useState<'auth' | 'perfil'>('auth');

  return (
    <div>
      <div className="flex gap-2" style={{ padding: '8px 16px' }}>
        <Button
          variant={view === 'auth' ? 'primary' : 'secondary'}
          onClick={() => setView('auth')}
        >
          Ver Auth
        </Button>
        <Button
          variant={view === 'perfil' ? 'primary' : 'secondary'}
          onClick={() => setView('perfil')}
        >
          Ver Perfil
        </Button>
      </div>

      {view === 'auth' ? <AuthPage /> : <PerfilPage />}
    </div>
  );
}

export default App;
