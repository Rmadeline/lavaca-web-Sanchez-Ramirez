import { Button } from '../../atoms/Button/Button';
import './Navbar.scss';

export type NavSection = 'auth' | 'perfil' | 'vacas' | 'aportes';

type Props = {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
};

export function Navbar({ activeSection, onNavigate }: Props) {
  const items: { key: NavSection; label: string }[] = [
    { key: 'vacas', label: 'Mis Vacas' },
    { key: 'aportes', label: 'Aportes' },
    { key: 'perfil', label: 'Perfil' },
    { key: 'auth', label: 'Acceso' },
  ];

  return (
    <nav className="navbar">
      <span className="navbar__brand">LaVaca</span>
      <div className="navbar__links">
        {items.map((item) => (
          <Button
            key={item.key}
            variant={activeSection === item.key ? 'primary' : 'secondary'}
            onClick={() => onNavigate(item.key)}
          >
            {item.label}
          </Button>
        ))}
      </div>
    </nav>
  );
}
