import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactMessageSchema } from "@shared/schema";
import { z } from "zod";
import * as nodemailer from "nodemailer";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      // Validate request body
      const validatedData = insertContactMessageSchema.parse(req.body);
      
      // Store the message
      const message = await storage.createContactMessage(validatedData);
      
      // Send email notification
      try {
        await sendContactEmail(validatedData);
      } catch (emailError) {
        console.error("Failed to send email notification:", emailError);
        // Don't fail the request if email fails, just log it
      }
      
      res.json({ success: true, message: "Message sent successfully" });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid input", 
          errors: error.errors 
        });
      } else {
        console.error("Contact form error:", error);
        res.status(500).json({ 
          success: false, 
          message: "Failed to send message" 
        });
      }
    }
  });

  // Get contact messages endpoint (for admin purposes)
  app.get("/api/contact", async (req, res) => {
    try {
      const messages = await storage.getContactMessages();
      res.json(messages);
    } catch (error) {
      console.error("Failed to fetch contact messages:", error);
      res.status(500).json({ message: "Failed to fetch messages" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

async function sendContactEmail(contactData: { name: string; email: string; message: string }) {
  // Email configuration - use environment variables
  const emailConfig = {
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: parseInt(process.env.SMTP_PORT || "587"),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER || process.env.EMAIL_USER,
      pass: process.env.SMTP_PASS || process.env.EMAIL_PASS,
    },
  };

  // Skip email sending if no configuration is provided
  if (!emailConfig.auth.user || !emailConfig.auth.pass) {
    console.log("Email configuration not found, skipping email notification");
    return;
  }

  const transporter = nodemailer.createTransport(emailConfig);

  // Send to the specified owner email
  const ownerEmail = "hananmoiz904@gmail.com";

  const mailOptions = {
    from: emailConfig.auth.user,
    to: ownerEmail,
    subject: `New Contact Form Submission from ${contactData.name} - Eventora`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
        <div style="background-color: #000000; color: #d4af37; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
          <h1 style="margin: 0; font-size: 28px;">✨ Eventora</h1>
          <p style="margin: 5px 0 0 0; font-size: 16px;">New Contact Form Submission</p>
        </div>
        
        <div style="background-color: white; padding: 30px; border-radius: 0 0 8px 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
          <h2 style="color: #333; margin-top: 0;">Contact Details</h2>
          
          <div style="margin: 20px 0;">
            <p style="margin: 10px 0;"><strong style="color: #d4af37;">Name:</strong> ${contactData.name}</p>
            <p style="margin: 10px 0;"><strong style="color: #d4af37;">Email:</strong> <a href="mailto:${contactData.email}" style="color: #0066cc;">${contactData.email}</a></p>
          </div>
          
          <div style="margin: 20px 0;">
            <h3 style="color: #333; margin-bottom: 10px;">Message:</h3>
            <div style="background-color: #f8f8f8; padding: 15px; border-left: 4px solid #d4af37; border-radius: 4px;">
              <p style="margin: 0; line-height: 1.6; color: #333;">${contactData.message.replace(/\n/g, '<br>')}</p>
            </div>
          </div>
          
          <div style="margin: 30px 0 0 0; padding: 20px; background-color: #f8f8f8; border-radius: 4px; text-align: center;">
            <p style="margin: 0; color: #666; font-size: 14px;">
              <em>This message was sent from the Eventora website contact form.</em><br>
              <strong>Reply directly to this email to respond to ${contactData.name}</strong>
            </p>
          </div>
        </div>
      </div>
    `,
    replyTo: contactData.email,
  };

  await transporter.sendMail(mailOptions);
  console.log(`Contact form email sent to ${ownerEmail} from ${contactData.name} (${contactData.email})`);
}