const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();

exports.isAuthenticated = async (req, res, next) => {
  try {
    const { token } = req.cookies;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "You are not authenticated. Please login again.",
      });
    }

    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = decodedToken;
    next();
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Invalid or expired token. Please login again.",
    });
  }
};
