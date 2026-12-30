export type Delivery = {
  id: string;
  from: string;
  to: string;
  item: string;
  fee: number;
  status: 'open' | 'claimed' | 'done';
  town: string;
};

export const deliveries: Delivery[] = [
  { id: 'd1', from: 'Farmacia Medica', to: 'Str. Mihai Viteazu 12', item: 'Medicamente + rețetă', fee: 12, status: 'open', town: 'Suceava' },
  { id: 'd2', from: 'Magazin Local', to: 'Sat Bosanci', item: 'Alimente 3 pungi', fee: 25, status: 'open', town: 'Suceava' },
  { id: 'd3', from: 'Depozit materiale', to: 'Șantier DN2', item: 'Sac ciment 25kg x4', fee: 40, status: 'claimed', town: 'Bacău' },
];
