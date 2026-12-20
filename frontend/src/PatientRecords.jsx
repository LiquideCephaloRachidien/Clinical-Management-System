import {
  BODY_AREA_OPTIONS,
  GENDER_OPTIONS,
  ONSET_OPTIONS,
  labelFor,
} from './intakeOptions.js';

export default function PatientRecords({ patients, onEdit, onDelete }) {
  if (patients.length === 0) {
    return (
      <section className="records">
        <h2>Submitted intakes</h2>
        <p className="empty-state">No patient intakes yet.</p>
      </section>
    );
  }

  return (
    <section className="records">
      <h2>Submitted intakes</h2>
      <div className="record-list">
        {patients.map((patient) => (
          <article key={patient.id} className="record-card">
            <header>
              <h3>
                {patient.firstName} {patient.lastName}
              </h3>
              <p>
                Age {patient.age}
                {patient.gender ? ` · ${labelFor(GENDER_OPTIONS, patient.gender)}` : ''}
              </p>
            </header>
            <p className="record-complaint">{patient.chiefComplaint}</p>
            <dl>
              <div>
                <dt>Area</dt>
                <dd>{labelFor(BODY_AREA_OPTIONS, patient.bodyArea)}</dd>
              </div>
              <div>
                <dt>Started</dt>
                <dd>{labelFor(ONSET_OPTIONS, patient.symptomOnset)}</dd>
              </div>
              <div>
                <dt>Pain</dt>
                <dd>{patient.painLevel ?? '—'} / 10</dd>
              </div>
              <div>
                <dt>Allergies</dt>
                <dd>{patient.allergies || '—'}</dd>
              </div>
            </dl>
            <div className="record-actions">
              <button type="button" className="secondary-btn" onClick={() => onEdit(patient)}>
                Edit
              </button>
              <button type="button" className="danger-btn" onClick={() => onDelete(patient.id)}>
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
