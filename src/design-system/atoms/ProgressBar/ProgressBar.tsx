import './ProgressBar.scss';

export function ProgressBar({ percent }: { percent: number }) {
  const safePercent = Math.min(100, Math.max(0, percent));
  return (
    <div className="progress">
      <div className="progress__fill" style={{ width: `${safePercent}%` }} />
    </div>
  );
}
