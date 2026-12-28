export type VacaMember = {
  name: string;
  amount: number;
};

export type Vaca = {
  id: string;
  title: string;
  description: string;
  goalAmount: number;
  currentAmount: number;
  members: VacaMember[];
};
