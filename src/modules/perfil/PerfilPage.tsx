import { useState, type FormEvent } from 'react';
import { DashboardLayout } from '../../design-system/templates/DashboardLayout/DashboardLayout';
import { Label } from '../../design-system/atoms/Label/Label';
import { Input } from '../../design-system/atoms/Input/Input';
import { Button } from '../../design-system/atoms/Button/Button';
import { Chip } from '../../design-system/atoms/Chip/Chip';
import './PerfilPage.scss';

export function PerfilPage() {
  const [nombre, setNombre] = useState('Madeline Ramírez');
  const [correo, setCorreo] = useState('madeline@ejemplo.com');
  const [saved, setSaved] = useState('');

  function handleSave(e: FormEvent) {
    e.preventDefault();
    setSaved('Perfil actualizado (datos de prueba).');
  }

  return (
    <DashboardLayout>
      <section className="perfil-card">
        <div className="perfil-card__top">
          <div>
            <h1>Mi perfil</h1>
            <p className="text-muted">Datos de tu cuenta en LaVaca</p>
          </div>
          <Chip>Integrante activa</Chip>
        </div>

        <form onSubmit={handleSave} className="flex-col gap-4">
          <div className="flex-col gap-2">
            <Label htmlFor="perfil-nombre">Nombre completo</Label>
            <Input id="perfil-nombre" value={nombre} onChange={setNombre} />
          </div>

          <div className="flex-col gap-2">
            <Label htmlFor="perfil-correo">Correo electrónico</Label>
            <Input
              id="perfil-correo"
              type="email"
              value={correo}
              onChange={setCorreo}
            />
          </div>

          <Button type="submit" variant="primary">
            Guardar cambios
          </Button>
        </form>

        {saved && <p className="perfil-card__saved">{saved}</p>}
      </section>
    </DashboardLayout>
  );
}
