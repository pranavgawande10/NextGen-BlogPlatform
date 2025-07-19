const transporter = require("../utils/nodemailer");
const dotenv = require("dotenv");
dotenv.config();
const { newsLetterEmailTemplate } = require("../utils/emailTemplate");

exports.sendMessage = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email field is required.",
      });
    }

    //send email
    await transporter.sendMail({
      from: process.env.MAIL_USER,
      to: email,
      subject: "You're Subscribed! Welcome to Our Newsletter 🎉",
      html: newsLetterEmailTemplate(email),
    });

    return res.status(200).json({
      success: true,
      message: "Thank you for subscribing! A welcome email has been sent to your inbox."
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
