package RestAPI.app.demo.Controller;

import RestAPI.app.demo.Models.Patient;

public final class PatientIntakeValidator {

    private static final String NAME_REGEX = "^[A-Za-z]+(?: [A-Za-z]+)*$";
    private static final String PHONE_REGEX = "^\\(\\d{3}\\) \\d{3}-\\d{4}$";
    private static final String EMAIL_REGEX = "^[A-Za-z0-9](?:[A-Za-z0-9._%+-]*[A-Za-z0-9])?@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)+$";
    private static final int MAX_NAME_LENGTH = 50;
    private static final int MAX_EMAIL_LENGTH = 254;

    private PatientIntakeValidator() {
    }

    public static String validateAboutYou(Patient patient) {
        String firstNameError = validateName(patient.getFirstName(), "First name");
        if (firstNameError != null) {
            return firstNameError;
        }

        String lastNameError = validateName(patient.getLastName(), "Last name");
        if (lastNameError != null) {
            return lastNameError;
        }

        String phoneError = validatePhone(patient.getPhone());
        if (phoneError != null) {
            return phoneError;
        }

        return validateEmail(patient.getEmail());
    }

    public static void normalizeAboutYou(Patient patient) {
        if (patient.getFirstName() != null) {
            patient.setFirstName(patient.getFirstName().trim());
        }
        if (patient.getLastName() != null) {
            patient.setLastName(patient.getLastName().trim());
        }
        patient.setPhone(formatPhoneNumber(patient.getPhone()));
        if (patient.getEmail() != null) {
            patient.setEmail(patient.getEmail().trim());
        }
    }

    private static String validateName(String value, String fieldLabel) {
        String name = value == null ? "" : value.trim();

        if (name.isEmpty()) {
            return fieldLabel + " is required. Use letters and spaces only, up to 50 characters.";
        }
        if (name.length() > MAX_NAME_LENGTH) {
            return fieldLabel + " must be 50 characters or fewer.";
        }
        if (!name.matches(NAME_REGEX)) {
            return fieldLabel + " can only contain letters and spaces. No numbers or special characters.";
        }
        return null;
    }

    private static String validatePhone(String value) {
        String digits = value == null ? "" : value.replaceAll("\\D", "");
        String formatted = formatPhoneNumber(value);

        if (digits.isEmpty()) {
            return "Phone number is required. Use the format (123) 456-7890.";
        }
        if (digits.length() != 10 || !formatted.matches(PHONE_REGEX)) {
            return "Enter a 10-digit phone number. It will be formatted as (123) 456-7890.";
        }
        return null;
    }

    private static String validateEmail(String value) {
        String email = value == null ? "" : value.trim();

        if (email.isEmpty()) {
            return "Email is required. Use a format like name@example.com.";
        }
        if (email.length() > MAX_EMAIL_LENGTH) {
            return "Email must be 254 characters or fewer.";
        }
        if (!email.contains("@")) {
            return "Email must include an @ and a domain, such as name@example.com.";
        }
        if (email.contains("..") || !email.matches(EMAIL_REGEX)) {
            return "Enter a valid email address with an @ and a domain, such as name@example.com.";
        }
        return null;
    }

    static String formatPhoneNumber(String value) {
        if (value == null) {
            return "";
        }

        String digits = value.replaceAll("\\D", "");
        if (digits.length() > 10) {
            return value.trim();
        }
        if (digits.isEmpty()) {
            return "";
        }
        if (digits.length() < 3) {
            return digits;
        }
        if (digits.length() == 3) {
            return "(" + digits + ")";
        }
        if (digits.length() < 6) {
            return "(" + digits.substring(0, 3) + ") " + digits.substring(3);
        }
        if (digits.length() == 6) {
            return "(" + digits.substring(0, 3) + ") " + digits.substring(3) + "-";
        }
        return "(" + digits.substring(0, 3) + ") " + digits.substring(3, 6) + "-" + digits.substring(6);
    }
}
