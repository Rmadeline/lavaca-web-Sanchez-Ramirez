import { useState, type FormEvent } from 'react';
import { AuthLayout } from '../../design-system/templates/AuthLayout/AuthLayout';
import { Label } from '../../design-system/atoms/Label/Label';
import { Input } from '../../design-system/atoms/Input/Input';
import { Button } from '../../design-system/atoms/Button/Button';
import './AuthPage.scss';

export function AuthPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setMessage('Completa correo y contraseña.');
      return;
    }
    setMessage(
      mode === 'login'
        ? `Sesión iniciada (prueba) como ${email}`
        : `Cuenta creada (prueba) para ${name || email}`,
    );
  }

  return (
    <AuthLayout>
      <div className="auth-box">
        <h1>LaVaca</h1>
        <p className="text-muted">
          {mode === 'login' ? 'Inicia sesión para aportar' : 'Crea tu cuenta'}
        </p>

        <form onSubmit={handleSubmit} className="flex-col gap-4">
          {mode === 'register' && (
            <div className="flex-col gap-2">
              <Label htmlFor="auth-name">Nombre</Label>
              <Input
                id="auth-name"
                placeholder="Tu nombre"
                value={name}
                onChange={setName}
              />
            </div>
          )}

          <div className="flex-col gap-2">
            <Label htmlFor="auth-email">Correo</Label>
            <Input
              id="auth-email"
              type="email"
              placeholder="correo@ejemplo.com"
              value={email}
              onChange={setEmail}
            />
          </div>

          <div className="flex-col gap-2">
            <Label htmlFor="auth-password">Contraseña</Label>
            <Input
              id="auth-password"
              type="password"
              placeholder="********"
              value={password}
              onChange={setPassword}
            />
          </div>

          <Button type="submit" variant="primary">
            {mode === 'login' ? 'Entrar' : 'Registrarme'}
          </Button>
        </form>

        {message && <p className="auth-box__msg">{message}</p>}

        <div className="auth-box__switch">
          <Button
            variant="secondary"
            onClick={() => {
              setMode(mode === 'login' ? 'register' : 'login');
              setMessage('');
            }}
          >
            {mode === 'login' ? 'Crear cuenta' : 'Ya tengo cuenta'}
          </Button>
        </div>
      </div>
    </AuthLayout>
  );
}
