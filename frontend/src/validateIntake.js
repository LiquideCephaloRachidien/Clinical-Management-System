const NAME_REGEX = /^[A-Za-z]+(?: [A-Za-z]+)*$/;
const PHONE_REGEX = /^\(\d{3}\) \d{3}-\d{4}$/;
const EMAIL_REGEX = /^[A-Za-z0-9](?:[A-Za-z0-9._%+-]*[A-Za-z0-9])?@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)+$/;
const MAX_NAME_LENGTH = 50;
const MAX_EMAIL_LENGTH = 254;

export function phoneDigits(value) {
  return String(value ?? '').replace(/\D/g, '').slice(0, 10);
}

export function formatPhoneNumber(value) {
  const digits = phoneDigits(value);

  if (digits.length === 0) return '';
  if (digits.length < 3) return digits;
  if (digits.length === 3) return `(${digits})`;
  if (digits.length < 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  if (digits.length === 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}-`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export function caretAfterPhoneDigits(formatted, digitCount) {
  if (!formatted || digitCount <= 0) return 0;

  let seen = 0;
  for (let index = 0; index < formatted.length; index += 1) {
    if (/\d/.test(formatted[index])) {
      seen += 1;
      if (seen === digitCount) {
        let caret = index + 1;
        while (caret < formatted.length && /\D/.test(formatted[caret])) {
          caret += 1;
        }
        return caret;
      }
    }
  }

  return formatted.length;
}

export function deletePhoneDigit(formatted, caret, direction) {
  const digits = phoneDigits(formatted);
  const digitsBeforeCaret = phoneDigits(String(formatted ?? '').slice(0, caret)).length;

  if (direction === 'backward') {
    if (digitsBeforeCaret === 0) {
      return { value: formatPhoneNumber(digits), caret: 0 };
    }
    const nextDigits = digits.slice(0, digitsBeforeCaret - 1) + digits.slice(digitsBeforeCaret);
    const value = formatPhoneNumber(nextDigits);
    return { value, caret: caretAfterPhoneDigits(value, digitsBeforeCaret - 1) };
  }

  if (digitsBeforeCaret >= digits.length) {
    return { value: formatPhoneNumber(digits), caret: caretAfterPhoneDigits(formatPhoneNumber(digits), digitsBeforeCaret) };
  }

  const nextDigits = digits.slice(0, digitsBeforeCaret) + digits.slice(digitsBeforeCaret + 1);
  const value = formatPhoneNumber(nextDigits);
  return { value, caret: caretAfterPhoneDigits(value, digitsBeforeCaret) };
}

export function validateName(value, fieldLabel) {
  const name = String(value ?? '').trim();

  if (!name) {
    return `${fieldLabel} is required. Use letters and spaces only, up to 50 characters.`;
  }
  if (name.length > MAX_NAME_LENGTH) {
    return `${fieldLabel} must be 50 characters or fewer.`;
  }
  if (!NAME_REGEX.test(name)) {
    return `${fieldLabel} can only contain letters and spaces. No numbers or special characters.`;
  }
  return '';
}

export function validatePhone(value) {
  const formatted = formatPhoneNumber(value);

  if (!formatted) {
    return 'Phone number is required. Use the format (123) 456-7890.';
  }
  if (!PHONE_REGEX.test(formatted)) {
    return 'Enter a 10-digit phone number. It will be formatted as (123) 456-7890.';
  }
  return '';
}

export function validateEmail(value) {
  const email = String(value ?? '').trim();

  if (!email) {
    return 'Email is required. Use a format like name@example.com.';
  }
  if (email.length > MAX_EMAIL_LENGTH) {
    return 'Email must be 254 characters or fewer.';
  }
  if (!email.includes('@')) {
    return 'Email must include an @ and a domain, such as name@example.com.';
  }
  if (email.includes('..') || !EMAIL_REGEX.test(email)) {
    return 'Enter a valid email address with an @ and a domain, such as name@example.com.';
  }
  return '';
}

export function validateAboutYouField(field, value) {
  if (field === 'firstName') return validateName(value, 'First name');
  if (field === 'lastName') return validateName(value, 'Last name');
  if (field === 'phone') return validatePhone(value);
  if (field === 'email') return validateEmail(value);
  return '';
}

export function validateAboutYou(form) {
  return {
    firstName: validateName(form.firstName, 'First name'),
    lastName: validateName(form.lastName, 'Last name'),
    phone: validatePhone(form.phone),
    email: validateEmail(form.email),
  };
}

export function hasFieldErrors(fieldErrors) {
  return Object.values(fieldErrors).some(Boolean);
}
