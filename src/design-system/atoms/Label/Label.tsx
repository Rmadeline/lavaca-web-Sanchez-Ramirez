type Props = {
  htmlFor?: string;
  children: string;
};

export function Label({ htmlFor, children }: Props) {
  return (
    <label htmlFor={htmlFor} className="text-muted">
      {children}
    </label>
  );
}
