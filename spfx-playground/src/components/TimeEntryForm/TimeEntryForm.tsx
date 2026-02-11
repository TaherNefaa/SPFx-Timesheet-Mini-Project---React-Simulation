import * as React from 'react';
import { useState } from 'react';
import { ITimeEntryFormProps } from './ITimeEntryFormProps';
import styles from './TimeEntryForm.module.scss';

export default function TimeEntryForm(props: ITimeEntryFormProps) {
  const [date, setDate] = useState('');
  const [hours, setHours] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (date && hours > 0) {
      props.onAddEntry({ date, hours });
      setDate('');
      setHours(0);
    } else {
      alert('Veuillez saisir une date et des heures valides !');
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label>
        Date :
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </label>
      <label>
        Heures :
        <input
          type="number"
          min={0}
          value={hours}
          onChange={(e) => setHours(Number(e.target.value))}
        />
      </label>
      <button type="submit">Ajouter</button>
    </form>
  );
}
