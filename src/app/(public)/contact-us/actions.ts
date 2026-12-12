'use server';

import { headers } from 'next/headers';
import { z } from 'zod';
import nodemailer from 'nodemailer';
import { rateLimit } from '@/lib/rate-limit';

const sanitize = (s: string) => s.replace(/[\r\n\x00-\x1F\x7F]/g, ' ').trim();

const escapeHtml = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

const contactFormSchema = z.object({
  title: z.string().min(1, 'Title is required').max(20).transform(sanitize),
  name: z.string().min(2, 'Name must be at least 2 characters.').max(100).transform(sanitize),
  phone: z.string().min(10, 'Phone number must be at least 10 digits.').max(20).transform(sanitize),
  email: z.string().email('Please enter a valid email address.').max(254),
  comments: z.string().min(10, 'Comments must be at least 10 characters.').max(5000).transform(sanitize),
});

export async function sendContactEmail(formData: unknown) {
  const ip = (await headers()).get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (!rateLimit(`contact:${ip}`, 5, 10 * 60_000)) {
    return { success: false, message: 'Too many enquiries. Please try again in a few minutes.' };
  }

  const parsedData = contactFormSchema.safeParse(formData);

  if (!parsedData.success) {
    return { success: false, message: 'Invalid form data.' };
  }

  const { title, name, phone, email, comments } = parsedData.data;

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
  });

  try {
    await transporter.sendMail({
      // An address object keeps quotes in the name from changing the header.
      from: { name, address: process.env.SMTP_USER! },
      replyTo: email,
      to: process.env.SMTP_TO_EMAIL,
      subject: `New Enquiry from ${title}. ${name}`,
      html: `
        <h1>New Website Enquiry</h1>
        <p><strong>Name:</strong> ${escapeHtml(title)}. ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        <hr>
        <p><strong>Comments:</strong></p>
        <p>${escapeHtml(comments)}</p>
      `,
    });
    return { success: true, message: 'Thank you for your enquiry. We will get back to you soon.' };
  } catch (error) {
    console.error('Failed to send email:', error);
    return { success: false, message: 'Sorry, there was an error sending your message. Please try again later.' };
  }
}
