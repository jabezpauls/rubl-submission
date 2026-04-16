import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// MongoDB Connection
mongoose
  .connect(process.env.MONGODB_URI || "mongodb://localhost:27017/rubl")
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Waitlist schema
const waitlistSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  company: String,
  role: String,
  createdAt: { type: Date, default: Date.now },
});

const Waitlist = mongoose.model("Waitlist", waitlistSchema);

// Middleware
const corsOrigins = (
  process.env.CORS_ORIGIN ||
  "http://localhost:1235,https://rubl.in,https://www.rubl.in"
).split(",");

app.use(cors({ origin: corsOrigins }));
app.use(express.json());

// Email transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const getRecipients = () => {
  const emails = process.env.RECIPIENT_EMAILS || "";
  return emails.split(",").map((e) => e.trim()).filter(Boolean);
};

// ===================
// ROUTES
// ===================

// POST /api/waitlist
app.post("/api/waitlist", async (req, res) => {
  try {
    const { name, email, company, role } = req.body;

    if (!name || !email) {
      return res
        .status(400)
        .json({ success: false, error: "Name and email are required" });
    }

    // Check for duplicate
    const existing = await Waitlist.findOne({ email });
    if (existing) {
      return res.json({
        success: true,
        message: "You're already on the waitlist!",
        duplicate: true,
      });
    }

    // Save to MongoDB (critical — must succeed)
    await Waitlist.create({ name, email, company, role });
    console.log(`Waitlist signup saved: ${name} <${email}>`);

    // Email is best-effort — don't fail the request if SMTP is misconfigured
    try {
      const recipients = getRecipients();
      if (recipients.length > 0 && process.env.SMTP_USER && process.env.SMTP_PASS) {
        await transporter.sendMail({
          from: `"rubl Waitlist" <${process.env.SMTP_USER}>`,
          to: recipients,
          replyTo: email,
          subject: `New Waitlist Signup: ${name}`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #4353ff; border-bottom: 2px solid #4353ff; padding-bottom: 10px;">
                New Waitlist Signup 🎉
              </h2>
              <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
                <tr>
                  <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold; width: 100px;">Name:</td>
                  <td style="padding: 10px; border-bottom: 1px solid #eee;">${name}</td>
                </tr>
                <tr>
                  <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold;">Email:</td>
                  <td style="padding: 10px; border-bottom: 1px solid #eee;"><a href="mailto:${email}">${email}</a></td>
                </tr>
                ${company ? `<tr><td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold;">Company:</td><td style="padding: 10px; border-bottom: 1px solid #eee;">${company}</td></tr>` : ""}
                ${role ? `<tr><td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold;">Role:</td><td style="padding: 10px; border-bottom: 1px solid #eee;">${role}</td></tr>` : ""}
              </table>
            </div>
          `,
        });

        await transporter.sendMail({
          from: `"rubl" <${process.env.SMTP_USER}>`,
          to: email,
          subject: "You're on the rubl waitlist! 🚀",
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f9f9ff; padding: 40px; border-radius: 12px;">
              <div style="text-align: center; margin-bottom: 32px;">
                <span style="font-size: 36px; font-weight: 900; color: #4353ff;">rubl</span>
              </div>
              <h2 style="color: #111; text-align: center;">You're in, ${name}! 🎉</h2>
              <p style="color: #555; text-align: center; font-size: 16px; line-height: 1.6;">
                You're on the rubl waitlist. We're building the CRM that builds itself — 
                and we'll reach out as soon as your spot is ready.
              </p>
              <div style="background: #4353ff; border-radius: 8px; padding: 24px; margin: 32px 0; text-align: center; color: white;">
                <div style="font-size: 14px; opacity: 0.8; margin-bottom: 8px;">What you're getting access to:</div>
                <div style="font-size: 18px; font-weight: bold;">Auto-capture CRM + AI Studio + AI Showcase</div>
                <div style="font-size: 13px; opacity: 0.7; margin-top: 8px;">5 minutes from signup to seeing your pipeline</div>
              </div>
              <p style="color: #888; text-align: center; font-size: 13px;">
                We'll keep you posted as we get closer to launch.<br/>
                — The rubl team
              </p>
            </div>
          `,
        });
        console.log(`Emails sent for: ${email}`);
      } else {
        console.log("SMTP not configured — skipping emails");
      }
    } catch (emailErr) {
      console.error("Email failed (signup still saved):", emailErr.message);
    }

    res.json({ success: true, message: "You're on the waitlist!" });
  } catch (error) {
    console.error("Waitlist error:", error);
    res.status(500).json({ success: false, error: "Failed to join waitlist" });
  }
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", mongodb: mongoose.connection.readyState === 1 });
});

app.listen(PORT, () => {
  console.log(`rubl waitlist server running on port ${PORT}`);
});
