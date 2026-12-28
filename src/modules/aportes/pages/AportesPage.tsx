import { useState, type FormEvent } from 'react';
import { Label } from '../../../design-system/atoms/Label/Label';
import { Button } from '../../../design-system/atoms/Button/Button';
import { FormField } from '../../../design-system/molecules/FormField/FormField';
import { MemberChip } from '../../../design-system/molecules/MemberChip/MemberChip';
import type { Vaca } from '../../vacas/models/vaca.model';
import type { Aporte } from '../models/aporte.model';
import './AportesPage.scss';

type Props = {
  vacas: Vaca[];
  aportes: Aporte[];
  preselectedVacaId?: string;
  onAddAporte: (vacaId: string, memberName: string, amount: number) => void;
};

export function AportesPage({
  vacas,
  aportes,
  preselectedVacaId,
  onAddAporte,
}: Props) {
  const [vacaId, setVacaId] = useState(preselectedVacaId || vacas[0]?.id || '');
  const [memberName, setMemberName] = useState('');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const numericAmount = Number(amount);
    if (!vacaId || !memberName.trim() || numericAmount <= 0) {
      setError('Selecciona una vaca, ingresa tu nombre y un monto mayor a 0.');
      return;
    }
    onAddAporte(vacaId, memberName.trim(), numericAmount);
    setMemberName('');
    setAmount('');
    setError('');
  }

  return (
    <div className="aportes-page">
      <h2>Registrar Aporte</h2>

      <form onSubmit={handleSubmit} className="aportes-page__card">
        <div className="flex-col gap-1">
          <Label htmlFor="select-vaca">Elige la vaca</Label>
          <select
            id="select-vaca"
            className="aportes-page__select"
            value={vacaId}
            onChange={(e) => setVacaId(e.target.value)}
          >
            {vacas.map((v) => (
              <option key={v.id} value={v.id}>
                {v.title} (Meta: ${v.goalAmount})
              </option>
            ))}
          </select>
        </div>

        <FormField
          id="aporte-member"
          label="Tu nombre"
          placeholder="Ej. Sylvia"
          value={memberName}
          onChange={setMemberName}
        />

        <FormField
          id="aporte-amount"
          label="Monto a aportar ($)"
          type="number"
          placeholder="20"
          value={amount}
          onChange={setAmount}
          error={error}
        />

        <Button type="submit" variant="primary">
          Confirmar Aporte
        </Button>
      </form>

      <div className="aportes-page__card">
        <h3>Historial de Aportes</h3>
        {aportes.map((item) => (
          <div key={item.id} className="aportes-page__item">
            <div>
              <strong>{item.vacaTitle}</strong>
              <p className="text-muted">{item.date}</p>
            </div>
            <MemberChip name={item.memberName} amount={item.amount} />
          </div>
        ))}
      </div>
    </div>
  );
}
