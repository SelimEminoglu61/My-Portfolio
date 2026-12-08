import * as yup from "yup";

export const contactLimits = { name: 80, surname: 80, email: 74, message: 1500 };

const gmailAddress = /^[a-z0-9]+(?:\.[a-z0-9]+)*(?:\+[^@\s]+)?@gmail\.com$/i;
const text = yup.string().transform((_, originalValue) =>
  typeof originalValue === "string" ? originalValue.trim() : undefined
);

export const contactSchema = yup.object({
  name: text
    .required("Enter your first name.")
    .max(contactLimits.name, "Use 80 characters or fewer.")
    .matches(/^[^\r\n]*$/, "Enter your first name on one line."),
  surname: text
    .required("Enter your last name.")
    .max(contactLimits.surname, "Use 80 characters or fewer.")
    .matches(/^[^\r\n]*$/, "Enter your last name on one line."),
  email: text
    .required("Enter your Gmail address.")
    .email("Enter a valid Gmail address.")
    .max(contactLimits.email, "Enter a valid Gmail address.")
    .matches(gmailAddress, {
      message: "Use an address ending in @gmail.com.",
      excludeEmptyString: true,
    }),
  message: text
    .required("Enter your message.")
    .max(contactLimits.message, "Use 1,500 characters or fewer."),
});
