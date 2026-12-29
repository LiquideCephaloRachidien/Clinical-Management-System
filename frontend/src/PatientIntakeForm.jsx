import { useLayoutEffect, useRef } from 'react';
import {
  ALCOHOL_OPTIONS,
  ASSOCIATED_SYMPTOMS,
  BODY_AREA_OPTIONS,
  DURATION_OPTIONS,
  GENDER_OPTIONS,
  ONSET_OPTIONS,
  PREGNANCY_OPTIONS,
  RED_FLAG_SYMPTOMS,
  SMOKING_OPTIONS,
  TREND_OPTIONS,
  YES_NO_OPTIONS,
  ageFromDateOfBirth,
} from './intakeOptions.js';
import {
  caretAfterPhoneDigits,
  deletePhoneDigit,
  formatPhoneNumber,
  phoneDigits,
} from './validateIntake.js';

function PhoneField({ value, error, onChange, onBlur }) {
  const inputRef = useRef(null);
  const pendingCaret = useRef(null);

  useLayoutEffect(() => {
    if (pendingCaret.current == null || !inputRef.current) return;
    const caret = pendingCaret.current;
    pendingCaret.current = null;
    inputRef.current.setSelectionRange(caret, caret);
  }, [value]);

  function commitPhone(nextValue, caret) {
    pendingCaret.current = caret;
    if (nextValue === value) {
      inputRef.current?.setSelectionRange(caret, caret);
      pendingCaret.current = null;
      return;
    }
    onChange(nextValue);
  }

  function handleChange(event) {
    const raw = event.target.value;
    const caret = event.target.selectionStart ?? raw.length;
    const digitsBeforeCaret = phoneDigits(raw.slice(0, caret)).length;
    const formatted = formatPhoneNumber(raw);
    commitPhone(formatted, caretAfterPhoneDigits(formatted, digitsBeforeCaret));
  }

  function handleKeyDown(event) {
    const input = event.currentTarget;
    const start = input.selectionStart;
    const end = input.selectionEnd;
    if (start == null || end == null || start !== end) return;

    if (event.key === 'Backspace') {
      event.preventDefault();
      const result = deletePhoneDigit(input.value, start, 'backward');
      commitPhone(result.value, result.caret);
      return;
    }

    if (event.key === 'Delete') {
      event.preventDefault();
      const result = deletePhoneDigit(input.value, start, 'forward');
      commitPhone(result.value, result.caret);
    }
  }

  return (
    <Field id="phone" label="Phone number" error={error}>
      <input
        ref={inputRef}
        id="phone"
        type="tel"
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onBlur={onBlur}
        className={error ? 'invalid' : ''}
        placeholder="(123) 456-7890"
        required
      />
    </Field>
  );
}

function Field({ id, label, hint, error, children }) {
  return (
    <label className="field" htmlFor={id}>
      <span className="field-label">{label}</span>
      {children}
      {error ? <span className="field-error">{error}</span> : null}
      {!error && hint ? <span className="field-hint">{hint}</span> : null}
    </label>
  );
}

function SelectField({ id, label, value, onChange, options, required = false, hint }) {
  return (
    <Field id={id} label={label} hint={hint}>
      <select id={id} value={value} onChange={onChange} required={required}>
        <option value="">Select...</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

function CheckboxGroup({ legend, options, values, onToggle }) {
  return (
    <fieldset className="checkbox-group">
      <legend>{legend}</legend>
      <div className="checkbox-grid">
        {options.map((option) => (
          <label key={option.value} className="checkbox-item">
            <input
              type="checkbox"
              checked={values.includes(option.value)}
              onChange={() => onToggle(option.value)}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function PatientIntakeForm({
  form,
  fieldErrors,
  editingId,
  submitting,
  error,
  onChange,
  onBlurField,
  onToggleList,
  onSubmit,
  onCancelEdit,
}) {
  function handleDateOfBirth(event) {
    const dateOfBirth = event.target.value;
    onChange('dateOfBirth', dateOfBirth);
    onChange('age', ageFromDateOfBirth(dateOfBirth));
  }

  const showEmergencyNotice = form.redFlagSymptoms.length > 0;

  
  return (
    <form className="intake-form" onSubmit={onSubmit}>
      <div className="form-intro">
        {/*<p className="eyebrow">Patient intake</p>*/}
        <h1>Please answer this form to get triaged with a health practicionner. </h1>
        <p>
          Answer as completely as you can. These details will later help a
          pre-diagnosis step and match you with the right health practitioner.
          <br />
          If you are not able to fill up this form due to a disability, if you require assistance,
          or if you prefer to be triaged by a person, please take a number and sit in the waiting room.
          A nurse will call you shortly. 
        </p>
        <p className="demo-note">
          <strong>This is not a medical diagnosis.</strong> If you are in
          immediate danger, call emergency services now.
        </p>
      </div>

      {error ? <p className="banner error">{error}</p> : null}
      {showEmergencyNotice ? (
        <p className="banner warning">
          You selected a warning symptom. If this is happening right now and
          feels severe, seek emergency care instead of waiting for a routine
          appointment.
        </p>
      ) : null}

      <section className="form-section">
        <h2>About you</h2>
        <div className="field-grid">
          <Field id="firstName" label="First name" error={fieldErrors.firstName}>
            <input
              id="firstName"
              value={form.firstName}
              onChange={(event) => onChange('firstName', event.target.value)}
              onBlur={(event) => onBlurField('firstName', event.target.value)}
              className={fieldErrors.firstName ? 'invalid' : ''}
              maxLength={50}
              required
            />
          </Field>
          <Field id="lastName" label="Last name" error={fieldErrors.lastName}>
            <input
              id="lastName"
              value={form.lastName}
              onChange={(event) => onChange('lastName', event.target.value)}
              onBlur={(event) => onBlurField('lastName', event.target.value)}
              className={fieldErrors.lastName ? 'invalid' : ''}
              maxLength={50}
              required
            />
          </Field>
          <Field id="dateOfBirth" label="Date of birth">
            <input
              id="dateOfBirth"
              type="date"
              value={form.dateOfBirth}
              onChange={handleDateOfBirth}
              required
            />
          </Field>
          <Field id="age" label="Age" hint="Filled in from your date of birth">
            <input id="age" type="number" min="0" max="120" value={form.age} readOnly />
          </Field>
          <SelectField
            id="gender"
            label="Sex / gender"
            value={form.gender}
            onChange={(event) => onChange('gender', event.target.value)}
            options={GENDER_OPTIONS}
            required
          />
          <PhoneField
            value={form.phone}
            error={fieldErrors.phone}
            onChange={(nextValue) => onChange('phone', nextValue)}
            onBlur={(event) => onBlurField('phone', event.target.value)}
          />
          <Field id="email" label="Email" error={fieldErrors.email}>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={(event) => onChange('email', event.target.value)}
              onBlur={(event) => onBlurField('email', event.target.value)}
              className={fieldErrors.email ? 'invalid' : ''}
              placeholder="name@example.com"
              required
            />
          </Field>
        </div>
      </section>

      <section className="form-section">
        <h2>Today&apos;s concern</h2>
        <div className="field-grid">
          <Field
            id="chiefComplaint"
            label="What is the main reason for your visit?"
            hint="Use your own words, for example: chest tightness when climbing stairs."
          >
            <textarea
              id="chiefComplaint"
              rows="3"
              value={form.chiefComplaint}
              onChange={(event) => onChange('chiefComplaint', event.target.value)}
              required
            />
          </Field>
          <SelectField
            id="bodyArea"
            label="Where is the problem mainly located?"
            value={form.bodyArea}
            onChange={(event) => onChange('bodyArea', event.target.value)}
            options={BODY_AREA_OPTIONS}
            required
            hint="This later helps route you to a specialist."
          />
          <SelectField
            id="symptomOnset"
            label="When did this start?"
            value={form.symptomOnset}
            onChange={(event) => onChange('symptomOnset', event.target.value)}
            options={ONSET_OPTIONS}
            required
          />
          <SelectField
            id="symptomDuration"
            label="How long has it lasted?"
            value={form.symptomDuration}
            onChange={(event) => onChange('symptomDuration', event.target.value)}
            options={DURATION_OPTIONS}
            required
          />
          <SelectField
            id="symptomTrend"
            label="Is it changing?"
            value={form.symptomTrend}
            onChange={(event) => onChange('symptomTrend', event.target.value)}
            options={TREND_OPTIONS}
            required
          />
          <Field id="painLevel" label={`Pain or discomfort: ${form.painLevel} / 10`}>
            <input
              id="painLevel"
              type="range"
              min="0"
              max="10"
              value={form.painLevel}
              onChange={(event) => onChange('painLevel', event.target.value)}
            />
          </Field>
          <Field
            id="symptomDetails"
            label="Describe the symptoms in more detail"
            hint="Include what it feels like, how often it happens, and anything unusual."
          >
            <textarea
              id="symptomDetails"
              rows="4"
              value={form.symptomDetails}
              onChange={(event) => onChange('symptomDetails', event.target.value)}
              required
            />
          </Field>
          <Field id="aggravatingFactors" label="What makes it worse?">
            <textarea
              id="aggravatingFactors"
              rows="2"
              value={form.aggravatingFactors}
              onChange={(event) => onChange('aggravatingFactors', event.target.value)}
            />
          </Field>
          <Field id="relievingFactors" label="What makes it better?">
            <textarea
              id="relievingFactors"
              rows="2"
              value={form.relievingFactors}
              onChange={(event) => onChange('relievingFactors', event.target.value)}
            />
          </Field>
        </div>
        <CheckboxGroup
          legend="Which of these are you also experiencing?"
          options={ASSOCIATED_SYMPTOMS}
          values={form.associatedSymptoms}
          onToggle={(value) => onToggleList('associatedSymptoms', value)}
        />
      </section>

      <section className="form-section">
        <h2>Medical history</h2>
        <div className="field-grid">
          <Field id="allergies" label="Allergies" hint="Medications, foods, latex, or none">
            <textarea
              id="allergies"
              rows="2"
              value={form.allergies}
              onChange={(event) => onChange('allergies', event.target.value)}
              required
            />
          </Field>
          <Field
            id="currentMedications"
            label="Current medications"
            hint="Include prescriptions, over-the-counter drugs, and supplements"
          >
            <textarea
              id="currentMedications"
              rows="2"
              value={form.currentMedications}
              onChange={(event) => onChange('currentMedications', event.target.value)}
              required
            />
          </Field>
          <Field
            id="chronicConditions"
            label="Ongoing conditions"
            hint="For example: asthma, diabetes, high blood pressure, or none"
          >
            <textarea
              id="chronicConditions"
              rows="2"
              value={form.chronicConditions}
              onChange={(event) => onChange('chronicConditions', event.target.value)}
              required
            />
          </Field>
          <Field id="pastSurgeries" label="Past surgeries or hospital stays">
            <textarea
              id="pastSurgeries"
              rows="2"
              value={form.pastSurgeries}
              onChange={(event) => onChange('pastSurgeries', event.target.value)}
            />
          </Field>
          <SelectField
            id="hadSimilarProblemBefore"
            label="Have you had this problem before?"
            value={form.hadSimilarProblemBefore}
            onChange={(event) => onChange('hadSimilarProblemBefore', event.target.value)}
            options={YES_NO_OPTIONS}
            required
          />
        </div>
      </section>

      <section className="form-section">
        <h2>Lifestyle and safety</h2>
        <div className="field-grid">
          <SelectField
            id="smokingStatus"
            label="Smoking"
            value={form.smokingStatus}
            onChange={(event) => onChange('smokingStatus', event.target.value)}
            options={SMOKING_OPTIONS}
            required
          />
          <SelectField
            id="alcoholUse"
            label="Alcohol use"
            value={form.alcoholUse}
            onChange={(event) => onChange('alcoholUse', event.target.value)}
            options={ALCOHOL_OPTIONS}
            required
          />
          <SelectField
            id="pregnancyStatus"
            label="Pregnancy status"
            value={form.pregnancyStatus}
            onChange={(event) => onChange('pregnancyStatus', event.target.value)}
            options={PREGNANCY_OPTIONS}
            required
          />
          <Field
            id="additionalNotes"
            label="Anything else the care team should know?"
          >
            <textarea
              id="additionalNotes"
              rows="3"
              value={form.additionalNotes}
              onChange={(event) => onChange('additionalNotes', event.target.value)}
            />
          </Field>
        </div>
        <CheckboxGroup
          legend="Are any of these happening right now?"
          options={RED_FLAG_SYMPTOMS}
          values={form.redFlagSymptoms}
          onToggle={(value) => onToggleList('redFlagSymptoms', value)}
        />
      </section>

      <div className="form-actions">
        <button type="submit" className="primary-btn" disabled={submitting}>
          {submitting ? 'Saving...' : editingId ? 'Update intake' : 'Submit intake'}
        </button>
        {editingId ? (
          <button type="button" className="secondary-btn" onClick={onCancelEdit}>
            Cancel edit
          </button>
        ) : null}
      </div>
    </form>
  );
}
