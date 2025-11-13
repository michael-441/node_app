const nodemailer = require('nodemailer');
const mailTemplate = require('./mailTemplate');

// Create a transporter object using SMTP transport
const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587, // Use 587 for TLS
    secure: false, // true for 465, false for 587
    requireTLS: true,
    auth: {
        user: 'michael441lewis@gmail.com',
        pass: 'aqopwmyzjwwgodiq',
    },
});

// Function to send order confirmation email
const sendOrderConfirmationEmail = (toEmail, orderDetails) => {
  const mailOptions = {
    from: '"ShopEase" <michael441lewis@gmail.com>',
    to: toEmail,
    subject: 'Order Confirmation - ShopEase',
    text: `Thank you for your order! Here are your order details:\n\n${orderDetails}`,
    html: mailTemplate(orderDetails),
  };
    transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      return console.log('Error sending email:', error);
    }     
    console.log('Email sent successfully:', info.response);
    });
};

module.exports = { sendOrderConfirmationEmail };