import { useState, type FormEvent } from 'react';
import { Button } from '../../../design-system/atoms/Button/Button';
import { FormField } from '../../../design-system/molecules/FormField/FormField';
import { VacaProgress } from '../../../design-system/molecules/VacaProgress/VacaProgress';
import { MemberChip } from '../../../design-system/molecules/MemberChip/MemberChip';
import { VacaList } from '../../../design-system/organisms/VacaList/VacaList';
import type { Vaca } from '../models/vaca.model';
import './VacasPage.scss';

type Props = {
  vacas: Vaca[];
  onCreateVaca: (title: string, description: string, goalAmount: number) => void;
  onGoToAporte: (vaca: Vaca) => void;
};

export function VacasPage({ vacas, onCreateVaca, onGoToAporte }: Props) {
  const [view, setView] = useState<'list' | 'create' | 'detail'>('list');
  const [selectedVaca, setSelectedVaca] = useState<Vaca | null>(null);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [goal, setGoal] = useState('');
  const [error, setError] = useState('');

  function handleCreate(e: FormEvent) {
    e.preventDefault();
    const numericGoal = Number(goal);
    if (!title.trim() || !description.trim() || numericGoal <= 0) {
      setError('Completa título, descripción y una meta mayor a 0.');
      return;
    }
    onCreateVaca(title.trim(), description.trim(), numericGoal);
    setTitle('');
    setDescription('');
    setGoal('');
    setError('');
    setView('list');
  }

  return (
    <div className="vacas-page">
      <div className="vacas-page__header">
        <h2>Mis Vacas</h2>
        {view === 'list' ? (
          <Button variant="primary" onClick={() => setView('create')}>
            + Nueva Vaca
          </Button>
        ) : (
          <Button variant="secondary" onClick={() => setView('list')}>
            Volver a la lista
          </Button>
        )}
      </div>

      {view === 'list' && (
        <VacaList
          vacas={vacas}
          onSelectVaca={(vaca) => {
            setSelectedVaca(vaca);
            setView('detail');
          }}
          onContributeVaca={onGoToAporte}
        />
      )}

      {view === 'create' && (
        <form onSubmit={handleCreate} className="vacas-page__card">
          <h3>Crear nueva vaca</h3>
          <FormField
            id="vaca-title"
            label="Nombre de la vaca"
            placeholder="Ej. Paseo a la playa"
            value={title}
            onChange={setTitle}
          />
          <FormField
            id="vaca-desc"
            label="Descripción"
            placeholder="¿Para qué estamos juntando?"
            value={description}
            onChange={setDescription}
          />
          <FormField
            id="vaca-goal"
            label="Meta ($)"
            type="number"
            placeholder="100"
            value={goal}
            onChange={setGoal}
            error={error}
          />
          <Button type="submit" variant="primary">
            Guardar Vaca
          </Button>
        </form>
      )}

      {view === 'detail' && selectedVaca && (
        <div className="vacas-page__card">
          <h3>{selectedVaca.title}</h3>
          <p className="text-muted">{selectedVaca.description}</p>
          <VacaProgress
            currentAmount={selectedVaca.currentAmount}
            goalAmount={selectedVaca.goalAmount}
          />
          <div className="flex gap-2">
            {selectedVaca.members.map((m) => (
              <MemberChip key={m.name} name={m.name} amount={m.amount} />
            ))}
          </div>
          <Button variant="primary" onClick={() => onGoToAporte(selectedVaca)}>
            Hacer un aporte
          </Button>
        </div>
      )}
    </div>
  );
}
