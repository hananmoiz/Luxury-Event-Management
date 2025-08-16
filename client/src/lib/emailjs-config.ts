// EmailJS Configuration
// To set up EmailJS for your domain:
// 1. Go to https://www.emailjs.com/ and create a free account
// 2. Add your email service (Gmail recommended)
// 3. Create an email template with these variable names:
//    - {{from_name}} - sender's name
//    - {{from_email}} - sender's email
//    - {{message}} - message content
//    - {{to_email}} - recipient email (hananmoiz904@gmail.com)
//    - {{company_name}} - Eventora
// 4. Get your Service ID, Template ID, and Public Key
// 5. Replace the placeholders below with your actual values

export const EMAILJS_CONFIG = {
  serviceId: 'service_eventora', // Replace with your EmailJS Service ID
  templateId: 'template_eventora', // Replace with your EmailJS Template ID
  publicKey: 'YOUR_EMAILJS_PUBLIC_KEY', // Replace with your EmailJS Public Key
};

// Instructions for setup:
// 1. Visit https://www.emailjs.com/
// 2. Create account and verify your email
// 3. Go to Email Services and connect your Gmail account
// 4. Create a new Email Template with this content:

/*
Subject: New Contact Form - Eventora - {{from_name}}

Hello,

You have received a new message through the Eventora website contact form.

From: {{from_name}} ({{from_email}})
Company: {{company_name}}

Message:
{{message}}

---
This email was sent from the Eventora website contact form.
Reply directly to this email to respond to the sender.
*/

// 5. Replace the values in EMAILJS_CONFIG above with your actual values
// 6. Your contact form will work on any static hosting service!