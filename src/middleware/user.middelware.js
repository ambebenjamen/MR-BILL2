const User = require("../model/user");
const mailsender = require("../controller/user.controller")

const isValidEmail = (email) => {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
};

const emailValidation = async (req, res, next) => {
  const { email } = req.body;
  console.log(`email: ${email}`);
  
  const errors = [];
  try {
    if (!email) {
      errors.push({ message: "Please fill in the email field" });
    } else if (!isValidEmail(email)) {
      errors.push({ message: "Please enter a valid email" });
    }

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        errors: errors
      });
    }

    try {
      // Send the verification email
      const info = await mailsender(email);
      
      res.status(200).json({
        success: true,
        message: "Verification email sent successfully",
        messageId: info.messageId
      });
    } catch (mailError) {
      console.error('Error sending mail:', mailError);
      return res.status(500).json({
        success: false,
        message: mailError.message || "Failed to send verification email"
      });
    }
  } catch (error) {
    console.error('Email validation error:', error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = emailValidation
