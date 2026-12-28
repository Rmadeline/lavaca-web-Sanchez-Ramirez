import { Button } from '../../atoms/Button/Button';
import { VacaProgress } from '../../molecules/VacaProgress/VacaProgress';
import { MemberChip } from '../../molecules/MemberChip/MemberChip';
import './VacaCard.scss';

export type VacaItem = {
  id: string;
  title: string;
  description: string;
  goalAmount: number;
  currentAmount: number;
  members: { name: string; amount: number }[];
};

type Props = {
  vaca: VacaItem;
  onSelect: (vaca: VacaItem) => void;
  onContribute: (vaca: VacaItem) => void;
};

export function VacaCard({ vaca, onSelect, onContribute }: Props) {
  return (
    <article className="vaca-card">
      <div>
        <h3 className="vaca-card__title">{vaca.title}</h3>
        <p className="text-muted">{vaca.description}</p>
      </div>

      <VacaProgress
        currentAmount={vaca.currentAmount}
        goalAmount={vaca.goalAmount}
      />

      <div className="vaca-card__members">
        {vaca.members.map((member) => (
          <MemberChip
            key={member.name}
            name={member.name}
            amount={member.amount}
          />
        ))}
      </div>

      <div className="vaca-card__actions">
        <Button variant="secondary" onClick={() => onSelect(vaca)}>
          Ver detalle
        </Button>
        <Button variant="primary" onClick={() => onContribute(vaca)}>
          Aportar
        </Button>
      </div>
    </article>
  );
}
