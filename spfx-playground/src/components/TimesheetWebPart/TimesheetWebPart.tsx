import * as React from 'react';
import { useState, useEffect } from 'react';
import TimeEntryForm from '../TimeEntryForm/TimeEntryForm';
import styles from './TimesheetWebPart.module.scss';
import TimeList from '../TimeList/TimeList';
import ReportSummary from '../ReportSummary/ReportSummary';
import { ITimesheetWebPartProps } from './ITimesheetWebPartProps';
import { fetchUsers, fetchUserEntries, addEntry } from '../../api/api';

export default function TimesheetWebPart(props: ITimesheetWebPartProps) {
  const [entries, setEntries] = useState<{ date: string; hours: number }[]>([]);
  const [users, setUsers] = useState<any[]>([]);  
  const [selectedUser, setSelectedUser] = useState<any>(null); 

  useEffect(() => {
  fetchUsers().then(data => {
    setUsers(data);
    setSelectedUser(data[0]); // user par défaut
  });
}, []);
useEffect(() => {
  if (selectedUser) {
    fetchUserEntries(selectedUser.id).then(setEntries);
  }
}, [selectedUser]);

const handleAddEntry = async (entry: { date: string; hours: number }) => {
  if (!selectedUser) return;

  const updatedEntries = await addEntry(selectedUser.id, entry);
  setEntries(updatedEntries); // met à jour la liste
};



  return (
    <div className={styles.container}>
      <h2>Feuille de temps de {selectedUser?.name}</h2>
          <select onChange={e => setSelectedUser(users.find(u => u.id === +e.target.value))}>
        {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
    </select>
      <TimeEntryForm onAddEntry={handleAddEntry} />
      <TimeList entries={entries} />
      <ReportSummary entries={entries} />
    </div>
  );
}
