import { VacaCard, type VacaItem } from '../VacaCard/VacaCard';
import './VacaList.scss';

type Props = {
  vacas: VacaItem[];
  onSelectVaca: (vaca: VacaItem) => void;
  onContributeVaca: (vaca: VacaItem) => void;
};

export function VacaList({ vacas, onSelectVaca, onContributeVaca }: Props) {
  if (vacas.length === 0) {
    return (
      <div className="vaca-list__empty">
        <p className="text-muted">Aún no hay vacas creadas. ¡Crea la primera!</p>
      </div>
    );
  }

  return (
    <section className="vaca-list">
      {vacas.map((vaca) => (
        <VacaCard
          key={vaca.id}
          vaca={vaca}
          onSelect={onSelectVaca}
          onContribute={onContributeVaca}
        />
      ))}
    </section>
  );
}
