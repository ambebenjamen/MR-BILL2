const nodemailer = require("nodemailer");
require("dotenv").config();
const passworld = process.env.PASSWORLD;
const jwtSecret = process.env.JWT_SECRET;
const sending= process.env.RECIEVING_EMAIL
const jwt = require("jsonwebtoken");

const html = `
  <h1>Welcome to Nodemailer</h1>
  <p>Your verification token is: <b>{{token}}</b></p>
`;

const generateToken = () => {
  return require("crypto").randomBytes(5).toString("hex");
};

const token = generateToken();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "ambetambe41@gmail.com",
    pass: process.env.PASSWORLD,
  },
});

const sendMail = async (recipientEmail) => {
  try {
    if (!recipientEmail) {
      throw new Error('Recipient email is required');
    }

    const info = await transporter.sendMail({
      from: '"LAMBI" <ambebenjamen5@gmail.com>', 
      to: recipientEmail,                
      subject: "Email Verification ✔",
      text: `Your verification token is: ${token}`,             
      html: html.replace("{{token}}", token),       
    });

    console.log("✅ Message sent successfully to", recipientEmail, ":", info.messageId);
    return info;
  } catch (error) {
    console.error("❌ Error sending email:", error);
    throw error; // Re-throw to handle in the middleware
  }
};

module.exports = sendMail