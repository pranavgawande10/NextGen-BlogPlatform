const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const cors = require("cors");
const cookieParser = require("cookie-parser");
const path = require("path");

const connectDB = require("./config/db.config");
const cloudinaryConnect = require("./config/cloudinary.config");

//route handlers
const adminRoutes = require("./routes/admin.routes");
const blogRoutes = require("./routes/blog.routes");
const commentRoutes = require("./routes/comment.routes");
const newsletterRoutes = require("./routes/newsletter.routes");
const openaiRoutes = require("./routes/openai.routes");

const app = express();
const PORT = process.env.PORT || 5000;

//middleware configuration
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(
  cors({
    origin: process.env.CLIENT_URI,
    credentials: true,
  })
);
app.use(cookieParser());

//connect to mongo-database
connectDB();

//connect to cloudinary
cloudinaryConnect();

//route handlers
app.use("/api/auth/admin", adminRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/message", newsletterRoutes);
app.use("/api/openai", openaiRoutes);

app.get("/", (req, res) => {
  res.json({ message: "QuickBlog - GreatStack" });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port http://localhost:${PORT} `);
});
