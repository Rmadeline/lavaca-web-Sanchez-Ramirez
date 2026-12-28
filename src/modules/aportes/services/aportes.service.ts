import type { Aporte } from '../models/aporte.model';

const INITIAL_APORTES: Aporte[] = [
  {
    id: 'a1',
    vacaId: '1',
    vacaTitle: 'Asado de fin de semestre',
    memberName: 'Sylvia',
    amount: 35,
    date: '2026-12-27',
  },
  {
    id: 'a2',
    vacaId: '1',
    vacaTitle: 'Asado de fin de semestre',
    memberName: 'Madeline',
    amount: 30,
    date: '2026-12-28',
  },
];

export const aportesService = {
  getAll(): Aporte[] {
    return INITIAL_APORTES;
  },
};
