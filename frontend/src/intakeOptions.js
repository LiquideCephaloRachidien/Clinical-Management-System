export const GENDER_OPTIONS = [
  { value: 'female', label: 'Female' },
  { value: 'male', label: 'Male' },
  { value: 'other', label: 'Other' },
  { value: 'prefer_not_to_say', label: 'Prefer not to say' },
];

export const BODY_AREA_OPTIONS = [
  { value: 'general', label: 'Whole body / general' },
  { value: 'head_neuro', label: 'Head, brain, or nerves' },
  { value: 'eyes', label: 'Eyes' },
  { value: 'ent', label: 'Ears, nose, or throat' },
  { value: 'heart', label: 'Heart or circulation' },
  { value: 'lungs', label: 'Lungs or breathing' },
  { value: 'stomach', label: 'Stomach or digestion' },
  { value: 'urinary', label: 'Urinary or kidney' },
  { value: 'skin', label: 'Skin, hair, or nails' },
  { value: 'bones_joints', label: 'Bones, joints, or muscles' },
  { value: 'mental_health', label: 'Mood, anxiety, or sleep' },
  { value: 'womens_health', label: "Women's health" },
  { value: 'injury', label: 'Injury or accident' },
  { value: 'other', label: 'Other' },
];

export const ONSET_OPTIONS = [
  { value: 'today', label: 'Today' },
  { value: '1_3_days', label: '1 to 3 days ago' },
  { value: '4_7_days', label: '4 to 7 days ago' },
  { value: '1_4_weeks', label: '1 to 4 weeks ago' },
  { value: 'more_than_month', label: 'More than a month ago' },
];

export const DURATION_OPTIONS = [
  { value: 'less_than_day', label: 'Less than a day' },
  { value: '1_3_days', label: '1 to 3 days' },
  { value: '4_7_days', label: '4 to 7 days' },
  { value: '1_4_weeks', label: '1 to 4 weeks' },
  { value: 'more_than_month', label: 'More than a month' },
];

export const TREND_OPTIONS = [
  { value: 'better', label: 'Getting better' },
  { value: 'same', label: 'About the same' },
  { value: 'worse', label: 'Getting worse' },
  { value: 'comes_and_goes', label: 'Comes and goes' },
];

export const YES_NO_OPTIONS = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
  { value: 'unsure', label: 'Not sure' },
];

export const SMOKING_OPTIONS = [
  { value: 'never', label: 'Never smoked' },
  { value: 'former', label: 'Former smoker' },
  { value: 'current', label: 'Currently smoke' },
];

export const ALCOHOL_OPTIONS = [
  { value: 'none', label: 'None' },
  { value: 'occasional', label: 'Occasional' },
  { value: 'regular', label: 'Regular' },
];

export const PREGNANCY_OPTIONS = [
  { value: 'not_applicable', label: 'Not applicable' },
  { value: 'not_pregnant', label: 'Not pregnant' },
  { value: 'possibly_pregnant', label: 'Possibly pregnant' },
  { value: 'pregnant', label: 'Pregnant' },
  { value: 'unsure', label: 'Not sure' },
];

export const ASSOCIATED_SYMPTOMS = [
  { value: 'fever', label: 'Fever or chills' },
  { value: 'cough', label: 'Cough' },
  { value: 'shortness_of_breath', label: 'Shortness of breath' },
  { value: 'chest_pain', label: 'Chest pain or pressure' },
  { value: 'headache', label: 'Headache' },
  { value: 'dizziness', label: 'Dizziness or fainting' },
  { value: 'nausea', label: 'Nausea or vomiting' },
  { value: 'abdominal_pain', label: 'Abdominal pain' },
  { value: 'rash', label: 'Rash or skin change' },
  { value: 'joint_pain', label: 'Joint or muscle pain' },
  { value: 'fatigue', label: 'Unusual fatigue' },
  { value: 'sore_throat', label: 'Sore throat' },
  { value: 'vision_changes', label: 'Vision changes' },
  { value: 'numbness', label: 'Numbness or weakness' },
  { value: 'mood_sleep', label: 'Anxiety, low mood, or sleep trouble' },
  { value: 'urinary', label: 'Urinary pain or frequency' },
  { value: 'bleeding', label: 'Unusual bleeding' },
];

export const RED_FLAG_SYMPTOMS = [
  { value: 'severe_chest_pain', label: 'Severe chest pain or pressure' },
  { value: 'trouble_breathing', label: 'Trouble breathing' },
  { value: 'fainting', label: 'Fainting or nearly fainting' },
  { value: 'sudden_weakness', label: 'Sudden weakness, confusion, or trouble speaking' },
  { value: 'uncontrolled_bleeding', label: 'Uncontrolled bleeding' },
  { value: 'severe_allergic_reaction', label: 'Swelling of the face, lips, or throat' },
  { value: 'self_harm', label: 'Thoughts of harming yourself or someone else' },
];

export const EMPTY_INTAKE = {
  firstName: '',
  lastName: '',
  dateOfBirth: '',
  age: '',
  gender: '',
  phone: '',
  email: '',
  chiefComplaint: '',
  symptomDetails: '',
  bodyArea: '',
  symptomOnset: '',
  symptomDuration: '',
  painLevel: '0',
  symptomTrend: '',
  associatedSymptoms: [],
  aggravatingFactors: '',
  relievingFactors: '',
  allergies: '',
  currentMedications: '',
  chronicConditions: '',
  pastSurgeries: '',
  hadSimilarProblemBefore: '',
  smokingStatus: '',
  alcoholUse: '',
  pregnancyStatus: 'not_applicable',
  redFlagSymptoms: [],
  additionalNotes: '',
};

export function createMockIntake() {
  const dateOfBirth = '1994-05-12';

  return {
    firstName: 'Maya',
    lastName: 'Chen',
    dateOfBirth,
    age: ageFromDateOfBirth(dateOfBirth),
    gender: 'female',
    phone: '(514) 555-0148',
    email: 'maya.chen@clinic.org',
    chiefComplaint: 'Headache and light sensitivity for two days.',
    symptomDetails: 'Dull ache behind the eyes that gets worse with screens. No vomiting.',
    bodyArea: 'head_neuro',
    symptomOnset: '1_3_days',
    symptomDuration: '1_3_days',
    painLevel: '4',
    symptomTrend: 'same',
    associatedSymptoms: ['headache', 'fatigue'],
    aggravatingFactors: 'Bright lights and skipped meals.',
    relievingFactors: 'Resting in a dark room.',
    allergies: 'none',
    currentMedications: 'none',
    chronicConditions: 'none',
    pastSurgeries: 'none',
    hadSimilarProblemBefore: 'no',
    smokingStatus: 'never',
    alcoholUse: 'occasional',
    pregnancyStatus: 'not_applicable',
    redFlagSymptoms: [],
    additionalNotes: 'Mock intake for testing.',
  };
}

export function splitList(value) {
  if (!value) return [];
  return value.split(',').map((item) => item.trim()).filter(Boolean);
}

export function joinList(values) {
  return values.join(',');
}

export function ageFromDateOfBirth(dateOfBirth) {
  if (!dateOfBirth) return '';
  const birth = new Date(`${dateOfBirth}T00:00:00`);
  if (Number.isNaN(birth.getTime())) return '';
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age -= 1;
  }
  return age >= 0 ? String(age) : '';
}

export function labelFor(options, value) {
  return options.find((option) => option.value === value)?.label || value || '—';
}
