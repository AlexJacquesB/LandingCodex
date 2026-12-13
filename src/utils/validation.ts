import { contact } from "../content/contact";
import type { ContactMessage } from "../services/contact.service";
export function validate(message: ContactMessage) {
  const errors: Partial<Record<keyof ContactMessage, string>> = {};
  for (const field of ["name", "email", "subject", "message"] as const)
    if (!message[field].trim()) errors[field] = contact.errors.required;
  if (
    message.email.trim() &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(message.email.trim())
  )
    errors.email = contact.errors.email;
  if (
    message.phone.trim() &&
    (!/^[+\d\s().-]+$/.test(message.phone) ||
      !/^\d{7,15}$/.test(message.phone.replace(/\D/g, "")))
  )
    errors.phone = contact.errors.phone;
  return errors;
}
