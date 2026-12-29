//react client: runs in the browser. it asks, the controller answers

const BASE_URL = 'http://localhost:8080';

async function readError(res, fallback) {
  const message = await res.text();
  throw new Error(message || fallback);
}

export async function getPatients() {
  const res = await fetch(`${BASE_URL}/patients`);
  if (!res.ok) {
    throw new Error('Failed to load patients');
  }
  return res.json();
}

export async function savePatient(patient) {
  const res = await fetch(`${BASE_URL}/save`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patient),
  });
  if (!res.ok) {
    await readError(res, 'Failed to save patient');
  }
}

export async function updatePatient(id, patient) {
  const res = await fetch(`${BASE_URL}/update/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patient),
  });
  if (!res.ok) {
    await readError(res, 'Failed to update patient');
  }
}

export async function deletePatient(id) {
  const res = await fetch(`${BASE_URL}/delete/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) {
    throw new Error('Failed to delete patient');
  }
}
