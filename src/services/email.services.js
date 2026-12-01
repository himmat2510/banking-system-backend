require('dotenv').config();
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    type: 'OAuth2',
    user: process.env.EMAIL_USER,
    clientId: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET,
    refreshToken: process.env.REFRESH_TOKEN,
  },
});

// Verify the connection configuration
transporter.verify((error, success) => {
  if (error) {
    console.error('Error connecting to email server:', error);
  } else {
    console.log('Email server is ready to send messages');
  }
});

// Function to send email
const sendEmail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"finocore-banking" <${process.env.EMAIL_USER}>`, // sender address
      to, // list of receivers
      subject, // Subject line
      text, // plain text body
      html, // html body
    });

    console.log('Message sent: %s', info.messageId);
    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
  } catch (error) {
    console.error('Error sending email:', error);
  }
}

async function sendRegistrationEmail (userEmail, name){

    const Subject = 'Welcome to finocore-banking!'
    
    const text = `Hello ${name} ,\n\n Thankyou for registration on fincore-Banking .
    we' have excite to have you on board! \n\n Best regards \n The fincore-banking Team!`;

    const html = `<p>Hello ${name} ,</p> <p> Thankyou for registration at fincore-Banking.
    we' have excite to have you on board! , </p> <p>Best regards \n The fincore-banking Team</p>`

    await sendEmail (userEmail, Subject , text ,html )
}

async function sendTransactionEmail(userEmail, name , amount , toAccount) {
 
 const Subject= `Transaction Successful!`

const text = `Dear ${name},

We are pleased to inform you that your money transfer has been completed successfully.`

const html = `
<h3>Transaction Details:</h3>
<p>- Amount Transferred: ₹${amount} \n</p>
<p>- Receiver Account: ${toAccount}\n</p>
<p>- Transaction Status: Successful\n</p>
<p> /n</p>

<p>Your transaction has been processed successfully. /n</p>
<p>Thank you for banking with us./n</p>
<p>Best Regards, /n</p>
<p>Banking Support Team /n</p>`
 await sendEmail (userEmail, Subject , text ,html )
}

async function failureTransactionEmail(userEmail, name , amount , toAccount) {
  const Subject = `Transaction Failed!`;

  const text = `Dear ${name},`

  const html = `
    <h2>Transaction Failed!</h2>

    <p>Dear ${name},</p>

    <p>We regret to inform you that your money transfer could not be completed.</p>

    <h3>Transaction Details:</h3>

    <p><strong>Amount:</strong> ₹${amount}</p>
    <p><strong>Receiver Account:</strong> ${toAccount}</p>
    <p><strong>Transaction Status:</strong> Failed</p>
    <p><strong>Transaction Date:</strong> ${new Date().toLocaleString()}</p>

    <p>Your transaction has failed due to an unexpected issue.</p>

    <p>If any amount has been deducted from your account, please contact our banking support team.</p>

    <p>Thank you for your patience.</p>

    <p>Best Regards,<br>
    Banking Support Team</p>
`;

await sendEmail(userEmail, Subject, text, html);

  
}

module.exports = {
    sendRegistrationEmail , sendTransactionEmail ,failureTransactionEmail
};
