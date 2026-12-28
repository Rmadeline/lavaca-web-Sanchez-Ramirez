import { ProgressBar } from '../../atoms/ProgressBar/ProgressBar';
import './VacaProgress.scss';

type Props = {
  currentAmount: number;
  goalAmount: number;
};

export function VacaProgress({ currentAmount, goalAmount }: Props) {
  const percent = goalAmount > 0 ? Math.round((currentAmount / goalAmount) * 100) : 0;

  return (
    <div className="vaca-progress">
      <div className="vaca-progress__info">
        <span className="vaca-progress__amount">
          ${currentAmount.toFixed(2)} / ${goalAmount.toFixed(2)}
        </span>
        <span className="text-muted">{percent}%</span>
      </div>
      <ProgressBar percent={percent} />
    </div>
  );
}
