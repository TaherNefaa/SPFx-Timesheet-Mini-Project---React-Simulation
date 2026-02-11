import { TimeEntry } from './TimeEntry';

export interface User {
  id: number;
  name: string;
  timeEntries: TimeEntry[];
}
