import './Input.scss';

type Props = {
  id?: string;
  type?: 'text' | 'email' | 'password' | 'number';
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
};

export function Input({
  id,
  type = 'text',
  placeholder,
  value,
  onChange,
}: Props) {
  return (
    <input
      id={id}
      type={type}
      className="input"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
