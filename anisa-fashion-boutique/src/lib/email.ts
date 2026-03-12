import nodemailer from "nodemailer";

function getTransport() {
  const host = process.env.SMTP_HOST;
  const port = process.env.SMTP_PORT;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !port || !user || !pass) return null;

  return nodemailer.createTransport({
    host,
    port: Number(port),
    secure: Number(port) === 465,
    auth: { user, pass },
  });
}

export async function sendEmail(params: { to: string; subject: string; html: string }) {
  const transporter = getTransport();
  if (!transporter) {
    // Keep checkout and auth flows non-blocking in local dev.
    console.info("[email:skipped]", params.subject, params.to);
    return;
  }

  await transporter.sendMail({
    from: process.env.EMAIL_FROM ?? "ANISA Boutique <no-reply@anisa.com>",
    to: params.to,
    subject: params.subject,
    html: params.html,
  });
}
