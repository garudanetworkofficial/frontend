import type { Request, Response } from 'express';

interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service?: string;
  message: string;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default async function handler(req: Request, res: Response): Promise<void> {
  const { name, email, phone, company, service, message } = req.body as ContactPayload;

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    res.status(400).json({ error: 'Name is required (minimum 2 characters).' });
    return;
  }
  if (!email || !isValidEmail(email)) {
    res.status(400).json({ error: 'A valid email address is required.' });
    return;
  }
  if (!message || typeof message !== 'string' || message.trim().length < 10) {
    res.status(400).json({ error: 'Message is required (minimum 10 characters).' });
    return;
  }

  // Build a WhatsApp-ready message text (used by the frontend to open wa.me link)
  const lines = [
    '📋 *New Enquiry — Garuda Media Group*',
    '',
    `*Name:* ${name.trim()}`,
    `*Email:* ${email.trim()}`,
    phone ? `*Phone:* ${phone.trim()}` : null,
    company ? `*Company:* ${company.trim()}` : null,
    service ? `*Service Interest:* ${service}` : null,
    '',
    `*Message:*`,
    message.trim(),
  ].filter((l): l is string => l !== null);

  const whatsappText = encodeURIComponent(lines.join('\n'));

  res.status(200).json({
    ok: true,
    whatsappUrl: `https://wa.me/919876543210?text=${whatsappText}`,
  });
}
