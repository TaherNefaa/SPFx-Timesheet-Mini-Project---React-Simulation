// src/api.ts
export const API_URL = 'http://localhost:5000';

export async function fetchUsers() {
  const res = await fetch(`${API_URL}/users`);
  const data = await res.json();
  return data; // tableau de users
}

export async function fetchUserEntries(userId: number) {
  const res = await fetch(`${API_URL}/users/${userId}`);
  const data = await res.json();
  return data.timeEntries; // tableau des entries
}

export async function addEntry(userId: number, entry: { date: string; hours: number }) {
  await fetch(`${API_URL}/users/${userId}/entries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(entry)
  });
  // retourner les entries mises à jour
  return fetchUserEntries(userId);
}
