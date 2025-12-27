import nodemailer from 'nodemailer';

// Create reusable transporter
let transporter;

// Check if email configuration is provided
if (process.env.EMAIL_HOST && process.env.EMAIL_USER) {
  transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT || 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
  });

  // Verify transporter configuration
  transporter.verify((error, success) => {
    if (error) {
      console.log('Email transporter error:', error);
    } else {
      console.log('Email server is ready to send messages');
    }
  });
} else {
  // Create a test transporter for development (logs emails instead of sending)
  console.log('Email configuration not provided. Using test mode (emails will be logged, not sent).');
  transporter = nodemailer.createTransport({
    streamTransport: true,
    newline: 'unix',
    buffer: true,
  });
}

/**
 * Send email
 * @param {Object} options - Email options
 * @param {string} options.to - Recipient email address
 * @param {string} options.subject - Email subject
 * @param {string} options.html - Email HTML content
 * @param {string} options.text - Email text content (optional)
 */
export const sendEmail = async ({ to, subject, html, text }) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_FROM || 'Activity Planner <noreply@activityplanner.com>',
      to,
      subject,
      html,
      text: text || '',
    };

    const info = await transporter.sendMail(mailOptions);
    
    // If using test transporter, log the email content
    if (!process.env.EMAIL_HOST || !process.env.EMAIL_USER) {
      console.log('📧 Email (Test Mode):');
      console.log('  To:', to);
      console.log('  Subject:', subject);
      console.log('  Content:', info.message.toString().substring(0, 200) + '...');
    } else {
      console.log('Email sent:', info.messageId);
    }
    
    return info;
  } catch (error) {
    console.error('Error sending email:', error);
    throw error;
  }
};

/**
 * Send verification email
 */
export const sendVerificationEmail = async (user, token) => {
  const verificationUrl = `${process.env.CLIENT_URL}/verify-email/${token}`;
  
  const html = `
    <div style="font-family: 'Roboto', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background-color: #0A2240; padding: 30px; text-align: center;">
        <h1 style="color: #FFFFFF; margin: 0;">Activity Planner</h1>
      </div>
      <div style="background-color: #FFFFFF; padding: 40px; border: 1px solid #E5E7EB;">
        <h2 style="color: #0A2240; margin-top: 0;">Welcome, ${user.fullName}!</h2>
        <p style="color: #374151; font-size: 16px; line-height: 1.6;">
          Thank you for registering with Activity Planner. To complete your registration and verify your email address, please click the button below:
        </p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${verificationUrl}" 
             style="display: inline-block; background-color: #0077C8; color: #FFFFFF; padding: 14px 32px; text-decoration: none; border-radius: 4px; font-weight: 600; font-size: 16px;">
            Verify Email Address
          </a>
        </div>
        <p style="color: #6B7280; font-size: 14px; line-height: 1.6;">
          If the button doesn't work, copy and paste this link into your browser:
        </p>
        <p style="color: #0077C8; font-size: 14px; word-break: break-all;">
          ${verificationUrl}
        </p>
        <p style="color: #6B7280; font-size: 14px; line-height: 1.6; margin-top: 30px;">
          This link will expire in 24 hours. If you didn't create an account, please ignore this email.
        </p>
      </div>
      <div style="background-color: #F9FAFB; padding: 20px; text-align: center; border: 1px solid #E5E7EB; border-top: none;">
        <p style="color: #6B7280; font-size: 12px; margin: 0;">
          © ${new Date().getFullYear()} Activity Planner. All rights reserved.
        </p>
      </div>
    </div>
  `;

  await sendEmail({
    to: user.email,
    subject: 'Verify Your Email Address - Activity Planner',
    html,
  });
};

/**
 * Send password reset email
 */
export const sendPasswordResetEmail = async (user, token) => {
  const resetUrl = `${process.env.CLIENT_URL}/reset-password/${token}`;
  
  const html = `
    <div style="font-family: 'Roboto', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background-color: #0A2240; padding: 30px; text-align: center;">
        <h1 style="color: #FFFFFF; margin: 0;">Activity Planner</h1>
      </div>
      <div style="background-color: #FFFFFF; padding: 40px; border: 1px solid #E5E7EB;">
        <h2 style="color: #0A2240; margin-top: 0;">Password Reset Request</h2>
        <p style="color: #374151; font-size: 16px; line-height: 1.6;">
          Hello ${user.fullName},
        </p>
        <p style="color: #374151; font-size: 16px; line-height: 1.6;">
          We received a request to reset your password. Click the button below to create a new password:
        </p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${resetUrl}" 
             style="display: inline-block; background-color: #0077C8; color: #FFFFFF; padding: 14px 32px; text-decoration: none; border-radius: 4px; font-weight: 600; font-size: 16px;">
            Reset Password
          </a>
        </div>
        <p style="color: #6B7280; font-size: 14px; line-height: 1.6;">
          If the button doesn't work, copy and paste this link into your browser:
        </p>
        <p style="color: #0077C8; font-size: 14px; word-break: break-all;">
          ${resetUrl}
        </p>
        <p style="color: #6B7280; font-size: 14px; line-height: 1.6; margin-top: 30px;">
          This link will expire in 1 hour. If you didn't request a password reset, please ignore this email and your password will remain unchanged.
        </p>
      </div>
      <div style="background-color: #F9FAFB; padding: 20px; text-align: center; border: 1px solid #E5E7EB; border-top: none;">
        <p style="color: #6B7280; font-size: 12px; margin: 0;">
          © ${new Date().getFullYear()} Activity Planner. All rights reserved.
        </p>
      </div>
    </div>
  `;

  await sendEmail({
    to: user.email,
    subject: 'Password Reset Request - Activity Planner',
    html,
  });
};

export default transporter;
