import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { contactInfo } from "../../config/contact.config";
import { social } from "../../config/social.config";
import { contact } from "../../content/contact";
import { validate } from "../../utils/validation";
import { webLink } from "../../utils/links";
import {
  contactService,
  type ContactMessage,
  type ContactService,
} from "../../services/contact.service";
import { SectionHeading } from "../ui/SectionHeading";
import type { SectionProps } from "../../types/config.types";
const fields = ["name", "email", "phone", "subject", "message"] as const;
const empty: ContactMessage = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};
export function ContactForm({
  service = contactService,
}: {
  service?: ContactService;
}) {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({});
  const [state, setState] = useState<
    "idle" | "pending" | "success" | "failure"
  >("idle");
  const busy = useRef(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy.current) return;
    const problems = validate(values);
    setErrors(problems);
    const invalid = fields.find((f) => problems[f]);
    if (invalid) {
      setState("idle");
      document.getElementById("field-" + invalid)?.focus();
      return;
    }
    busy.current = true;
    setState("pending");
    try {
      await service.send({ ...values });
      setState("success");
      setValues(empty);
    } catch {
      setState("failure");
    } finally {
      busy.current = false;
    }
  }
  return (
    <form onSubmit={submit} noValidate>
      <div className="form-fields">
        {fields.map((field) => {
          const attrs = {
            id: "field-" + field,
            name: field,
            value: values[field],
            required: field !== "phone",
            disabled: state === "pending",
            "aria-invalid": !!errors[field],
            "aria-describedby": errors[field] ? "error-" + field : undefined,
            onChange: (
              e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
            ) => {
              setValues({ ...values, [field]: e.target.value });
              setErrors({ ...errors, [field]: undefined });
              setState("idle");
            },
          };
          return (
            <div className={"field field-" + field} key={field}>
              <label htmlFor={attrs.id}>{contact.labels[field]}</label>
              {field === "message" ? (
                <textarea {...attrs} rows={4} />
              ) : (
                <input
                  {...attrs}
                  type={
                    field === "email"
                      ? "email"
                      : field === "phone"
                        ? "tel"
                        : "text"
                  }
                  autoComplete={
                    field === "phone"
                      ? "tel"
                      : field === "subject"
                        ? "off"
                        : field
                  }
                />
              )}{" "}
              {errors[field] && (
                <span id={"error-" + field} className="error">
                  {errors[field]}
                </span>
              )}
            </div>
          );
        })}
      </div>
      <p className="form-note">{contact.demo}</p>
      <button className="btn primary" disabled={state === "pending"}>
        {state === "pending" ? contact.pending : contact.submit}
        <ArrowUpRight size={17} />
      </button>
      <p role="status" className={"response " + state}>
        {state === "success"
          ? contact.success
          : state === "failure"
            ? contact.failure
            : state === "pending"
              ? contact.pending
              : ""}
      </p>
    </form>
  );
}
export function Contact({ primary }: SectionProps) {
  return (
    <div className="shell section-space contact-grid">
      <div>
        <SectionHeading {...contact} primary={primary} />
        <p className="lead">{contact.description}</p>
        <address>
          {contactInfo.email && (
            <a href={"mailto:" + contactInfo.email}>
              <Mail />
              {contactInfo.email}
            </a>
          )}
          {contactInfo.phone && (
            <a href={"tel:" + contactInfo.phone.replace(/[^+\d]/g, "")}>
              <Phone />
              {contactInfo.phone}
            </a>
          )}
          {contactInfo.location && (
            <span>
              <MapPin />
              {contactInfo.location}
            </span>
          )}
        </address>
        <div className="socials">
          {[...social, { label: contact.whatsapp, url: contactInfo.whatsapp }]
            .filter((s) => webLink(s.url))
            .map((s) => (
              <a href={webLink(s.url)} key={s.label}>
                {s.label}
                <ArrowUpRight size={14} />
              </a>
            ))}
        </div>
      </div>
      <ContactForm />
    </div>
  );
}
