import { useEffect, useState } from 'react';
import { deletePatient, getPatients, savePatient, updatePatient } from './api.js';
import PatientIntakeForm from './PatientIntakeForm.jsx';
import PatientRecords from './PatientRecords.jsx';
import {
  EMPTY_INTAKE,
  joinList,
  splitList,
} from './intakeOptions.js';
import './App.css';

function toForm(patient) {
  return {
    firstName: patient.firstName || '',
    lastName: patient.lastName || '',
    dateOfBirth: patient.dateOfBirth || '',
    age: patient.age === 0 || patient.age ? String(patient.age) : '',
    gender: patient.gender || '',
    phone: patient.phone || '',
    email: patient.email || '',
    chiefComplaint: patient.chiefComplaint || '',
    symptomDetails: patient.symptomDetails || '',
    bodyArea: patient.bodyArea || '',
    symptomOnset: patient.symptomOnset || '',
    symptomDuration: patient.symptomDuration || '',
    painLevel: patient.painLevel === 0 || patient.painLevel ? String(patient.painLevel) : '0',
    symptomTrend: patient.symptomTrend || '',
    associatedSymptoms: splitList(patient.associatedSymptoms),
    aggravatingFactors: patient.aggravatingFactors || '',
    relievingFactors: patient.relievingFactors || '',
    allergies: patient.allergies || '',
    currentMedications: patient.currentMedications || '',
    chronicConditions: patient.chronicConditions || '',
    pastSurgeries: patient.pastSurgeries || '',
    hadSimilarProblemBefore: patient.hadSimilarProblemBefore || '',
    smokingStatus: patient.smokingStatus || '',
    alcoholUse: patient.alcoholUse || '',
    pregnancyStatus: patient.pregnancyStatus || 'not_applicable',
    redFlagSymptoms: splitList(patient.redFlagSymptoms),
    additionalNotes: patient.additionalNotes || '',
  };
}
 
function toPayload(form) {
  return {
    firstName: form.firstName.trim(),
    lastName: form.lastName.trim(),
    dateOfBirth: form.dateOfBirth,
    age: Number.parseInt(form.age, 10) || 0,
    gender: form.gender,
    phone: form.phone.trim(),
    email: form.email.trim(),
    chiefComplaint: form.chiefComplaint.trim(),
    symptomDetails: form.symptomDetails.trim(),
    bodyArea: form.bodyArea,
    symptomOnset: form.symptomOnset,
    symptomDuration: form.symptomDuration,
    painLevel: Number.parseInt(form.painLevel, 10),
    symptomTrend: form.symptomTrend,
    associatedSymptoms: joinList(form.associatedSymptoms),
    aggravatingFactors: form.aggravatingFactors.trim(),
    relievingFactors: form.relievingFactors.trim(),
    allergies: form.allergies.trim(),
    currentMedications: form.currentMedications.trim(),
    previousMedId: form.currentMedications.trim(),
    chronicConditions: form.chronicConditions.trim(),
    pastSurgeries: form.pastSurgeries.trim(),
    hadSimilarProblemBefore: form.hadSimilarProblemBefore,
    smokingStatus: form.smokingStatus,
    alcoholUse: form.alcoholUse,
    pregnancyStatus: form.pregnancyStatus,
    redFlagSymptoms: joinList(form.redFlagSymptoms),
    additionalNotes: form.additionalNotes.trim(),
    diagnosedIllness: '',
    prescribedMedId: '',
  };
}

export default function App() {
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState(EMPTY_INTAKE);
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');

  async function loadPatients() {
    try {
      const data = await getPatients();
      setPatients(data);
      setError('');
    } catch {
      setError('Could not load intakes. Is the backend running on port 8080?');
    }
  }

  useEffect(() => {
    let cancelled = false;

    getPatients()
      .then((data) => {
        if (!cancelled) {
          setPatients(data);
          setError('');
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError('Could not load intakes. Is the backend running on port 8080?');
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  function handleChange(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleToggleList(field, value) {
    setForm((current) => {
      const selected = current[field];
      const next = selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value];
      return { ...current, [field]: next };
    });
  }

  function resetForm() {
    setForm(EMPTY_INTAKE);
    setEditingId(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    setStatus('');

    try {
      const payload = toPayload(form);
      if (editingId) {
        await updatePatient(editingId, payload);
        setStatus('Intake updated.');
      } else {
        await savePatient(payload);
        setStatus('Intake submitted. Specialist booking will be added later.');
      }
      resetForm();
      await loadPatients();
    } catch {
      setError('Could not save this intake. Check that the backend is running.');
    } finally {
      setSubmitting(false);
    }
  }

  function handleEdit(patient) {
    setEditingId(patient.id);
    setForm(toForm(patient));
    setStatus('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this intake?')) return;
    try {
      await deletePatient(id);
      if (editingId === id) resetForm();
      await loadPatients();
    } catch {
      setError('Could not delete this intake.');
    }
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <p className="mainTitle">Clinical Management System</p>
        <p className="subTitle">Patient check-in</p>
      </header>

      {status ? <p className="banner success">{status}</p> : null}

      <PatientIntakeForm
        form={form}
        editingId={editingId}
        submitting={submitting}
        error={error}
        onChange={handleChange}
        onToggleList={handleToggleList}
        onSubmit={handleSubmit}
        onCancelEdit={resetForm}
      />

      <PatientRecords
        patients={patients}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}
