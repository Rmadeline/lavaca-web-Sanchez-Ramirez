import { useState } from 'react';
import { AuthPage } from './modules/auth/AuthPage';
import { PerfilPage } from './modules/perfil/PerfilPage';
import { VacasPage } from './modules/vacas/pages/VacasPage';
import { AportesPage } from './modules/aportes/pages/AportesPage';
import { vacasService } from './modules/vacas/services/vacas.service';
import { aportesService } from './modules/aportes/services/aportes.service';
import type { Vaca } from './modules/vacas/models/vaca.model';
import type { Aporte } from './modules/aportes/models/aporte.model';
import { Navbar, type NavSection } from './design-system/organisms/Navbar/Navbar';
import { DashboardLayout } from './design-system/templates/DashboardLayout/DashboardLayout';

export function App() {
  const [view, setView] = useState<NavSection>('vacas');
  const [vacas, setVacas] = useState<Vaca[]>(() => vacasService.getAll());
  const [aportes, setAportes] = useState<Aporte[]>(() => aportesService.getAll());
  const [selectedVacaId, setSelectedVacaId] = useState<string | undefined>();

  function handleCreateVaca(title: string, description: string, goalAmount: number) {
    const newVaca: Vaca = {
      id: String(Date.now()),
      title,
      description,
      goalAmount,
      currentAmount: 0,
      members: [],
    };
    setVacas((prev) => [newVaca, ...prev]);
  }

  function handleGoToAporte(vaca: Vaca) {
    setSelectedVacaId(vaca.id);
    setView('aportes');
  }

  function handleAddAporte(vacaId: string, memberName: string, amount: number) {
    const targetVaca = vacas.find((v) => v.id === vacaId);
    if (!targetVaca) return;

    const newAporte: Aporte = {
      id: String(Date.now()),
      vacaId,
      vacaTitle: targetVaca.title,
      memberName,
      amount,
      date: new Date().toISOString().slice(0, 10),
    };

    setAportes((prev) => [newAporte, ...prev]);
    setVacas((prev) =>
      prev.map((v) => {
        if (v.id !== vacaId) return v;
        const existingMember = v.members.find(
          (m) => m.name.toLowerCase() === memberName.toLowerCase(),
        );
        const updatedMembers = existingMember
          ? v.members.map((m) =>
              m.name.toLowerCase() === memberName.toLowerCase()
                ? { ...m, amount: m.amount + amount }
                : m,
            )
          : [...v.members, { name: memberName, amount }];

        return {
          ...v,
          currentAmount: v.currentAmount + amount,
          members: updatedMembers,
        };
      }),
    );
  }

  return (
    <div>
      <Navbar activeSection={view} onNavigate={setView} />

      {view === 'auth' ? (
        <AuthPage />
      ) : (
        <DashboardLayout>
          {view === 'perfil' && <PerfilPage />}
          {view === 'vacas' && (
            <VacasPage
              vacas={vacas}
              onCreateVaca={handleCreateVaca}
              onGoToAporte={handleGoToAporte}
            />
          )}
          {view === 'aportes' && (
            <AportesPage
              vacas={vacas}
              aportes={aportes}
              preselectedVacaId={selectedVacaId}
              onAddAporte={handleAddAporte}
            />
          )}
        </DashboardLayout>
      )}
    </div>
  );
}

export default App;
