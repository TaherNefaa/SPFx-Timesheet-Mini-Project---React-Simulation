import { User } from '../models/User';

export const usersMock: User[] = [
  {
    id: 1,
    name: 'Ali',
    timeEntries: [
      { date: '2026-02-01', hours: 8 },
      { date: '2026-02-02', hours: 6 },
       { date: '2026-02-01', hours: 7 },
      { date: '2026-02-03', hours: 5 }
    ]
  },
  {
    id: 2,
    name: 'Sara',
    timeEntries: [
      { date: '2026-02-01', hours: 7 },
      { date: '2026-02-03', hours: 5 }
    ]
  }
];
