import { Chip } from '../../atoms/Chip/Chip';
import './MemberChip.scss';

type Props = {
  name: string;
  amount?: number;
};

export function MemberChip({ name, amount }: Props) {
  const label = amount !== undefined ? `${name} ($${amount.toFixed(2)})` : name;

  return (
    <span className="member-chip">
      <Chip>{label}</Chip>
    </span>
  );
}
