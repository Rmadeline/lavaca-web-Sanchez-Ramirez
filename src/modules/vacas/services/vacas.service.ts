import type { Vaca } from '../models/vaca.model';

const INITIAL_VACAS: Vaca[] = [
  {
    id: '1',
    title: 'Asado de fin de semestre',
    description: 'Carne, bebidas y carbón para celebrar en grupo.',
    goalAmount: 120,
    currentAmount: 85,
    members: [
      { name: 'Sylvia', amount: 35 },
      { name: 'Madeline', amount: 30 },
      { name: 'Carlos', amount: 20 },
    ],
  },
  {
    id: '2',
    title: 'Regalo cumple de Ana',
    description: 'Audífonos inalámbricos entre todos.',
    goalAmount: 80,
    currentAmount: 40,
    members: [
      { name: 'Sylvia', amount: 20 },
      { name: 'Luis', amount: 20 },
    ],
  },
];

export const vacasService = {
  getAll(): Vaca[] {
    return INITIAL_VACAS;
  },
};
