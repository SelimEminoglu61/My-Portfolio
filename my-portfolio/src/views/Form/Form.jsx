import { useFormik } from "formik";
import { contactLimits, contactSchema } from "../../schema/index.js";
import { postContact } from "./contact-request.js";
import "./styleForm.css";

const initialValues = { name: "", surname: "", email: "", message: "" };

function Form() {
  const form = useFormik({
    initialValues,
    validationSchema: contactSchema,
    onSubmit: async (values, { setErrors, setStatus }) => {
      setStatus(undefined);
      const result = await postContact({ action: "request", ...values });
      if (result.ok) {
        setStatus({ email: values.email.trim() });
      } else {
        if (result.fields) setErrors(result.fields);
        setStatus({ error: result.message });
      }
    },
  });

  function renderField(name, label, {
    autoComplete, hint, placeholder, type = "text", multiline = false,
  } = {}) {
    const id = `contact-${name}`;
    const error = form.touched[name] && form.errors[name];
    const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ");
    const controlProps = {
      ...form.getFieldProps(name),
      id,
      required: true,
      maxLength: contactLimits[name],
      placeholder,
      readOnly: form.isSubmitting,
      "aria-invalid": error ? "true" : undefined,
      "aria-describedby": describedBy || undefined,
    };

    return (
      <div className="contact-field">
        <label htmlFor={id}>{label}</label>
        {multiline
          ? <textarea {...controlProps} rows={6} />
          : <input {...controlProps} type={type} autoComplete={autoComplete} />}
        {hint && <p className="contact-field-hint" id={`${id}-hint`}>{hint}</p>}
        {error && <p className="contact-field-error" id={`${id}-error`}>{error}</p>}
      </div>
    );
  }

  return (
    <form className="profile-card contact-form" aria-labelledby="contact-form-title"
      onSubmit={form.handleSubmit} noValidate>
      <h3 id="contact-form-title">Send a message</h3>
      <div className="contact-name-fields">
        {renderField("name", "First name", { autoComplete: "given-name" })}
        {renderField("surname", "Last name", { autoComplete: "family-name" })}
      </div>
      {renderField("email", "Gmail address", {
        type: "email",
        autoComplete: "email",
        placeholder: "you@gmail.com",
        hint: "A confirmation link will be sent to this address.",
      })}
      {renderField("message", "Message", {
        multiline: true,
        hint: `${form.values.message.length.toLocaleString("en-US")} / 1,500 characters`,
      })}

      <div className="contact-form-actions">
        <button className="profile-cv contact-submit" type="submit" disabled={form.isSubmitting}>
          {form.isSubmitting ? "Sending link…" : "Send confirmation link"}
        </button>
        <p>Open the link and confirm to deliver your message. The link expires after 15 minutes.</p>
      </div>
      {form.status?.email && (
        <p className="contact-feedback" role="status">
          Check your inbox or spam folder at <strong>{form.status.email}</strong> for the confirmation link.
        </p>
      )}
      {form.status?.error && (
        <p className="contact-feedback contact-feedback-error" role="alert">{form.status.error}</p>
      )}
      {form.submitCount > 0 && !form.status && Object.keys(form.errors).length > 0 && (
        <p className="contact-feedback contact-feedback-error" role="alert">Check the highlighted fields.</p>
      )}
    </form>
  );
}

export default Form;
