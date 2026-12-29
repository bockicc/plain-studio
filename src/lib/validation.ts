import { CONTACT_LIMITS } from '../data/contact';
import type { ContactFormErrors, ContactFormValues } from '../types';

export function validateContact(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const name = values.fullName.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) errors.fullName = 'required';
  else if (name.length > CONTACT_LIMITS.nameMax) errors.fullName = 'tooLong';

  if (!email) errors.email = 'required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > CONTACT_LIMITS.emailMax) {
    errors.email = 'invalid';
  }

  if (!message) errors.message = 'required';
  else if (message.length < CONTACT_LIMITS.messageMin) errors.message = 'tooShort';
  else if (message.length > CONTACT_LIMITS.messageMax) errors.message = 'tooLong';

  if (values.inquiryTypes.length === 0) errors.inquiryTypes = 'required';

  return errors;
}

export function hasErrors(errors: ContactFormErrors) {
  return Object.keys(errors).length > 0;
}
