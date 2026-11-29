const nodemailer = require('nodemailer');

function isEmailConfigured() {
  return Boolean(
    process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS
  );
}

function createTransporter() {
  if (!isEmailConfigured()) return null;
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

async function sendEnquiryNotification(enquiry, siteSettings) {
  const transporter = createTransporter();
  const recipient =
    process.env.ADMIN_NOTIFICATION_EMAIL || siteSettings?.email || '';

  if (!transporter || !recipient) {
    console.log(
      `[Email] SMTP not configured; enquiry from ${enquiry.customerName} (${enquiry.email}) stored in MongoDB.`
    );
    return { sent: false, reason: 'smtp_not_configured' };
  }

  const fromName = process.env.SMTP_FROM_NAME || 'New Hanuman Decorators';
  const fromEmail = process.env.SMTP_FROM_EMAIL || process.env.SMTP_USER;

  const html = `
    <div style="font-family: Georgia, serif; background:#F8F5EF; padding:32px; color:#171514;">
      <div style="max-width:600px; margin:0 auto; background:#FFFFFF; border:1px solid #C5A15B;">
        <div style="background:#4A1026; padding:24px 28px; color:#F8F5EF;">
          <h2 style="margin:0; font-size:22px; color:#E8D7B5;">New Consultation Enquiry</h2>
          <p style="margin:6px 0 0; font-size:13px; color:#D9A7A5;">New Hanuman Decorators — Digital Studio</p>
        </div>
        <div style="padding:28px; font-family: Arial, sans-serif; font-size:14px; line-height:1.6;">
          <p><strong>Client Name:</strong> ${enquiry.customerName}</p>
          <p><strong>Mobile:</strong> ${enquiry.mobileNumber}</p>
          <p><strong>Email:</strong> ${enquiry.email}</p>
          <p><strong>Event Type:</strong> ${enquiry.eventType}</p>
          <p><strong>Event Date:</strong> ${enquiry.eventDate}</p>
          <p><strong>Venue / Location:</strong> ${enquiry.eventLocation}</p>
          <p><strong>Approximate Budget:</strong> ${enquiry.budget || 'Not specified'}</p>
          <div style="margin-top:16px; padding:16px; background:#F8F5EF; border-left:3px solid #C5A15B;">
            <strong>Requirements:</strong><br/>
            ${enquiry.requirements.replace(/\n/g, '<br/>')}
          </div>
        </div>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: `"${fromName}" <${fromEmail}>`,
    to: recipient,
    replyTo: enquiry.email,
    subject: `New Enquiry: ${enquiry.eventType} — ${enquiry.customerName}`,
    html,
  });

  return { sent: true };
}

async function sendPasswordResetEmail(admin, resetUrl) {
  const transporter = createTransporter();
  if (!transporter) {
    console.warn(`[Email] SMTP not configured. Password reset URL for ${admin.email}: ${resetUrl}`);
    return { sent: false };
  }

  const fromName = process.env.SMTP_FROM_NAME || 'New Hanuman Decorators';
  const fromEmail = process.env.SMTP_FROM_EMAIL || process.env.SMTP_USER;

  await transporter.sendMail({
    from: `"${fromName}" <${fromEmail}>`,
    to: admin.email,
    subject: 'Admin Password Reset — New Hanuman Decorators',
    html: `
      <div style="font-family: Arial, sans-serif; padding:24px; background:#F8F5EF; color:#171514;">
        <div style="max-width:520px; margin:0 auto; background:#fff; border:1px solid #C5A15B; padding:28px;">
          <h2 style="color:#4A1026; margin-top:0;">Password Reset Request</h2>
          <p>Hello ${admin.name},</p>
          <p>We received a request to reset your owner administrator password for New Hanuman Decorators CMS.</p>
          <p style="margin:24px 0;">
            <a href="${resetUrl}" style="background:#4A1026; color:#E8D7B5; padding:12px 24px; text-decoration:none; display:inline-block;">Reset Password</a>
          </p>
          <p style="font-size:12px; color:#666;">This link expires in 20 minutes. If you did not request this, you may safely ignore this email.</p>
        </div>
      </div>
    `,
  });

  return { sent: true };
}

module.exports = {
  isEmailConfigured,
  sendEnquiryNotification,
  sendPasswordResetEmail,
};
