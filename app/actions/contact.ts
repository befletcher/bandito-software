"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

type ContactFormState = {
  success: boolean;
  error?: string;
};

export const sendContactEmail = async (
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> => {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const message = formData.get("message") as string;

  if (!name || !email || !message) {
    return { success: false, error: "All fields are required." };
  }

  const { error } = await resend.emails.send({
    from: "Bandito Software <onboarding@resend.dev>",
    to: ["bfletcher@gmail.com"],
    replyTo: email,
    subject: `Contact form: ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
  });

  if (error) {
    return { success: false, error: "Failed to send message. Please try again." };
  }

  return { success: true };
};
