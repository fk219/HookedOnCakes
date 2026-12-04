import nodemailer from 'nodemailer';

// Create transporter for sending emails
const createTransporter = () => {
  if (process.env.NODE_ENV === 'test') {
    return {
      sendMail: async (options) => {
        return { messageId: 'mock-email-id-' + Date.now() };
      }
    };
  }

  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: process.env.EMAIL_PORT || 587,
    secure: false, // true for 465, false for other ports
    connectionTimeout: 5000,
    greetingTimeout: 5000,
    socketTimeout: 10000,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  return transporter;
};

// Send password reset email
export const sendPasswordResetEmail = async (email, resetToken, userName) => {
  try {
    const transporter = createTransporter();
    
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;
    
    const mailOptions = {
      from: `"Hooked On Cakes" <${process.env.EMAIL_FROM || 'no-reply@furqankhan.dev'}>`,
      to: email,
      subject: 'Password Reset Request - Hooked On Cakes',
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: #543A14; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
              .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
              .button { display: inline-block; background: #543A14; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
              .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>🎂 Hooked On Cakes</h1>
              </div>
              <div class="content">
                <h2>Hello ${userName || 'Valued Customer'},</h2>
                <p>We received a request to reset your password. Click the button below to reset it:</p>
                <a href="${resetUrl}" class="button">Reset Password</a>
                <p>Or copy and paste this link into your browser:</p>
                <p style="word-break: break-all; color: #543A14;">${resetUrl}</p>
                <p><strong>This link will expire in 1 hour.</strong></p>
                <p>If you didn't request this, please ignore this email. Your password will remain unchanged.</p>
              </div>
              <div class="footer">
                <p>&copy; ${new Date().getFullYear()} Hooked On Cakes. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
    };

    await transporter.sendMail(mailOptions);
    return { success: true, message: 'Password reset email sent successfully' };
  } catch (error) {
    console.error('Error sending password reset email:', error);
    return { success: false, message: 'Failed to send email' };
  }
};

// Send order confirmation email
export const sendOrderConfirmationEmail = async (email, orderDetails, userName) => {
  try {
    const transporter = createTransporter();
    
    const itemsList = orderDetails.items.map(item => 
      `<li>${item.qty}x ${item.productId.name} (${item.size}) - ₹${item.unitPrice * item.qty}</li>`
    ).join('');

    const mailOptions = {
      from: `"Hooked On Cakes" <${process.env.EMAIL_FROM || 'no-reply@furqankhan.dev'}>`,
      to: email,
      subject: `Order Confirmation #${orderDetails._id}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: #543A14; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
              .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
              .order-details { background: white; padding: 20px; margin: 20px 0; border-radius: 5px; }
              .total { font-size: 18px; font-weight: bold; color: #543A14; }
              .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>🎂 Order Confirmed!</h1>
              </div>
              <div class="content">
                <h2>Thank you, ${userName || 'Valued Customer'}!</h2>
                <p>Your order has been placed successfully.</p>
                
                <div class="order-details">
                  <h3>Order Details</h3>
                  <p><strong>Order ID:</strong> ${orderDetails._id}</p>
                  <p><strong>Status:</strong> ${orderDetails.status}</p>
                  <ul>${itemsList}</ul>
                  <p class="total">Total: ₹${orderDetails.total}</p>
                </div>
                
                <p>We'll notify you when your order is confirmed and on its way!</p>
                <p>Estimated delivery time: 2-3 business days</p>
              </div>
              <div class="footer">
                <p>&copy; ${new Date().getFullYear()} Hooked On Cakes. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
    };

    await transporter.sendMail(mailOptions);
    return { success: true, message: 'Order confirmation email sent successfully' };
  } catch (error) {
    console.error('Error sending order confirmation email:', error);
    return { success: false, message: 'Failed to send email' };
  }
};

// Send order status update email
export const sendOrderStatusUpdateEmail = async (email, orderDetails, newStatus, userName) => {
  try {
    const transporter = createTransporter();
    
    const statusEmojis = {
      placed: '📦',
      confirmed: '✅',
      baking: '👨‍🍳',
      out_for_delivery: '🚚',
      delivered: '🎉',
      cancelled: '❌'
    };

    const mailOptions = {
      from: `"Hooked On Cakes" <${process.env.EMAIL_FROM || 'no-reply@furqankhan.dev'}>`,
      to: email,
      subject: `Order Status Update - ${newStatus.replace(/_/g, ' ').toUpperCase()}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: #543A14; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
              .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
              .status { font-size: 24px; font-weight: bold; color: #543A14; margin: 20px 0; }
              .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>${statusEmojis[newStatus] || '🎂'} Order Update</h1>
              </div>
              <div class="content">
                <h2>Hello ${userName || 'Valued Customer'},</h2>
                <p>Great news! Your order status has been updated:</p>
                <p class="status">${statusEmojis[newStatus] || ''} ${newStatus.replace(/_/g, ' ').toUpperCase()}</p>
                <p><strong>Order ID:</strong> ${orderDetails._id}</p>
                ${newStatus === 'delivered' ? '<p>Enjoy your delicious cake! We hope you love it! 🎂</p>' : ''}
                ${newStatus === 'out_for_delivery' ? '<p>Our delivery partner is on the way. Please keep your phone handy!</p>' : ''}
              </div>
              <div class="footer">
                <p>&copy; ${new Date().getFullYear()} Hooked On Cakes. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
    };

    await transporter.sendMail(mailOptions);
    return { success: true, message: 'Status update email sent successfully' };
  } catch (error) {
    console.error('Error sending status update email:', error);
    return { success: false, message: 'Failed to send email' };
  }
};

// Send refund email
export const sendOrderRefundEmail = async (email, orderDetails, userName) => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: `"Hooked On Cakes" <${process.env.EMAIL_FROM || 'no-reply@furqankhan.dev'}>`,
      to: email,
      subject: `Refund processed - Order #${orderDetails._id}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: #543A14; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
              .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
              .total { font-size: 18px; font-weight: bold; color: #543A14; }
              .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>Refund processed</h1>
              </div>
              <div class="content">
                <h2>Hello ${userName || 'Valued Customer'},</h2>
                <p>Your refund for order <strong>#${orderDetails._id}</strong> has been recorded.</p>
                <p class="total">Refunded: ₹${orderDetails.total}</p>
                <p>If you paid online, the amount returns to the original payment method. Cash orders are refunded by the bakery directly.</p>
              </div>
              <div class="footer">
                <p>&copy; ${new Date().getFullYear()} Hooked On Cakes. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
    };

    await transporter.sendMail(mailOptions);
    return { success: true, message: 'Refund email sent successfully' };
  } catch (error) {
    console.error('Error sending refund email:', error);
    return { success: false, message: 'Failed to send email' };
  }
};

// Send welcome email
export const sendWelcomeEmail = async (email, userName) => {
  try {
    const transporter = createTransporter();
    
    const mailOptions = {
      from: `"Hooked On Cakes" <${process.env.EMAIL_FROM || 'no-reply@furqankhan.dev'}>`,
      to: email,
      subject: 'Welcome to Hooked On Cakes! 🎂',
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: #543A14; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
              .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
              .button { display: inline-block; background: #543A14; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
              .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>🎂 Welcome to Hooked On Cakes!</h1>
              </div>
              <div class="content">
                <h2>Hello ${userName || 'Sweet Tooth'},</h2>
                <p>Welcome to our sweet family! We're thrilled to have you on board.</p>
                <p>Get ready to explore our delicious collection of cakes, donuts, and brownies crafted with love.</p>
                <a href="${process.env.FRONTEND_URL}/shop" class="button">Start Shopping</a>
                <p>Use code <strong>WELCOME10</strong> for 10% off your first order!</p>
              </div>
              <div class="footer">
                <p>&copy; ${new Date().getFullYear()} Hooked On Cakes. All rights reserved.</p>
              </div>
            </div>
          </body>
        </html>
      `,
    };

    await transporter.sendMail(mailOptions);
    return { success: true, message: 'Welcome email sent successfully' };
  } catch (error) {
    console.error('Error sending welcome email:', error);
    return { success: false, message: 'Failed to send email' };
  }
};

export default {
  sendPasswordResetEmail,
  sendOrderConfirmationEmail,
  sendOrderStatusUpdateEmail,
  sendOrderRefundEmail,
  sendWelcomeEmail,
};
