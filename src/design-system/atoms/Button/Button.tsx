import './Button.scss';

type Props = {
  children: string;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
  type?: 'button' | 'submit';
};

export function Button({
  children,
  variant = 'primary',
  onClick,
  type = 'button',
}: Props) {
  return (
    <button type={type} className={`btn btn--${variant}`} onClick={onClick}>
      {children}
    </button>
  );
}
