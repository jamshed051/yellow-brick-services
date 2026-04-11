import { Resend } from 'resend';

const resendApiKey = process.env.RESEND_API_KEY;
const resend = resendApiKey ? new Resend(resendApiKey) : null;
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || 'noreply@prestigefieldservices.com';
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@prestigefieldservices.com';
const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

interface VendorApplicationEmailData {
  full_name: string;
  email: string;
  business_name: string;
  application_id: string;
}

interface QuoteRequestEmailData {
  contact_name: string;
  email: string;
  company_name: string;
  service_type: string;
  request_id: string;
}

async function sendEmail(payload: Parameters<NonNullable<typeof resend>['emails']['send']>[0]) {
  if (!resend) {
    console.warn('Skipping email send because RESEND_API_KEY is not configured.');
    return;
  }

  await resend.emails.send(payload);
}

export async function sendVendorConfirmationEmail(data: VendorApplicationEmailData) {
  try {
    await sendEmail({
      from: FROM_EMAIL,
      to: data.email,
      subject: 'Application Received - Prestige Field Services',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2>Thank you for applying, ${data.full_name}!</h2>
          <p>We've received your vendor application for <strong>${data.business_name}</strong>.</p>
          <p><strong>Application ID:</strong> ${data.application_id}</p>
          <p>Our team will review your application and contact you within 2-3 business days.</p>
          <p>If you have any questions, please don't hesitate to reach out.</p>
          <p>Best regards,<br/>Prestige Field Services Team</p>
        </div>
      `
    });
  } catch (error) {
    console.error('Failed to send vendor confirmation email:', error);
    throw error;
  }
}

export async function sendVendorNotificationToAdmin(data: VendorApplicationEmailData) {
  try {
    await sendEmail({
      from: FROM_EMAIL,
      to: ADMIN_EMAIL,
      subject: `New Vendor Application: ${data.business_name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2>New Vendor Application Received</h2>
          <p><strong>Name:</strong> ${data.full_name}</p>
          <p><strong>Business:</strong> ${data.business_name}</p>
          <p><strong>Email:</strong> ${data.email}</p>
          <p><strong>Application ID:</strong> ${data.application_id}</p>
          <p><a href="${appUrl}/admin/vendors">Review in Dashboard</a></p>
        </div>
      `
    });
  } catch (error) {
    console.error('Failed to send admin notification email:', error);
    throw error;
  }
}

export async function sendQuoteConfirmationEmail(data: QuoteRequestEmailData) {
  try {
    await sendEmail({
      from: FROM_EMAIL,
      to: data.email,
      subject: 'Quote Request Received - Prestige Field Services',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2>Thank you, ${data.contact_name}!</h2>
          <p>We've received your quote request for <strong>${data.service_type}</strong>.</p>
          <p><strong>Request ID:</strong> ${data.request_id}</p>
          <p>Our team will prepare a quote and contact you shortly.</p>
          <p>Best regards,<br/>Prestige Field Services Team</p>
        </div>
      `
    });
  } catch (error) {
    console.error('Failed to send quote confirmation email:', error);
    throw error;
  }
}

export async function sendQuoteNotificationToAdmin(data: QuoteRequestEmailData) {
  try {
    await sendEmail({
      from: FROM_EMAIL,
      to: ADMIN_EMAIL,
      subject: `New Quote Request: ${data.service_type}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2>New Quote Request Received</h2>
          <p><strong>Contact:</strong> ${data.contact_name}</p>
          <p><strong>Company:</strong> ${data.company_name}</p>
          <p><strong>Email:</strong> ${data.email}</p>
          <p><strong>Service Type:</strong> ${data.service_type}</p>
          <p><strong>Request ID:</strong> ${data.request_id}</p>
          <p><a href="${appUrl}/admin/quotes">Review in Dashboard</a></p>
        </div>
      `
    });
  } catch (error) {
    console.error('Failed to send quote notification email:', error);
    throw error;
  }
}

export const sendVendorNotification = sendVendorNotificationToAdmin;
export const sendVendorConfirmation = sendVendorConfirmationEmail;
