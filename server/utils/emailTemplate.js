const dotenv = require("dotenv");
dotenv.config();

exports.newsLetterEmailTemplate = (email) => `
  <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f9f9f9;">
    <div style="max-width: 600px; margin: auto; background: #ffffff; padding: 30px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
      <h2 style="color: #5A3EAB;">Thanks for Subscribing!</h2>
      <p style="font-size: 16px; color: #333;">
        Hello, <strong>${email}</strong> 👋
      </p>
      <p style="font-size: 15px; line-height: 1.6; color: #555;">
        You're now part of our awesome newsletter list. We’ll be sending you weekly insights, fresh blog updates, and exclusive content straight to your inbox.
      </p>
      <p style="font-size: 15px; color: #555;">
        If you didn’t subscribe or have any questions, feel free to contact us.
      </p>
 <a href="${
   process.env.CLIENT_URI
 }" style="display: inline-block; margin-top: 20px; background: #5A3EAB; color: white; padding: 10px 20px; border-radius: 5px; text-decoration: none;">Visit Our Blog</a>


      <p style="margin-top: 40px; font-size: 12px; color: #999;">
        &copy; ${new Date().getFullYear()} YourCompany. All rights reserved.
      </p>
    </div>
  </div>
`;
