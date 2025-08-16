# EmailJS Setup Guide for Eventora

This guide will help you set up EmailJS so your contact form can send emails directly from the frontend without needing a backend server.

## Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

## Step 2: Add Email Service

1. Go to the **Email Services** tab in your EmailJS dashboard
2. Click **Add New Service**
3. Choose **Gmail** (recommended)
4. Follow the instructions to connect your Gmail account (`hananmoiz904@gmail.com`)

## Step 3: Create Email Template

1. Go to the **Email Templates** tab
2. Click **Create New Template**
3. Use this template:

**Template Name:** `template_eventora`

**Subject:**
```
New Contact Form - Eventora - {{from_name}}
```

**Content:**
```
Hello,

You have received a new message through the Eventora website contact form.

From: {{from_name}} ({{from_email}})
Company: {{company_name}}

Message:
{{message}}

---
This email was sent from the Eventora website contact form.
Reply directly to this email to respond to the sender.

Best regards,
Eventora Website System
```

**Settings:**
- To Email: `hananmoiz904@gmail.com`
- Reply To: `{{reply_to}}`

## Step 4: Get Your Configuration

1. Go to **Account** tab to get your **Public Key**
2. Note your **Service ID** from the Email Services tab
3. Note your **Template ID** from the Email Templates tab

## Step 5: Update the Code

Replace the placeholders in `client/src/pages/contact.tsx`:

```typescript
const serviceId = 'YOUR_SERVICE_ID'; // Replace with actual Service ID
const templateId = 'YOUR_TEMPLATE_ID'; // Replace with actual Template ID  
const publicKey = 'YOUR_PUBLIC_KEY'; // Replace with actual Public Key
```

## Step 6: Test the Contact Form

1. Fill out the contact form on your website
2. Check `hananmoiz904@gmail.com` for the email
3. The email should include all the form data and be reply-able

## Benefits of This Setup

✅ **No Backend Required** - Emails send directly from the browser
✅ **Static Hosting Compatible** - Works on Netlify, Vercel, GitHub Pages, etc.
✅ **Free Tier Available** - EmailJS offers 200 emails/month for free
✅ **Secure** - No API keys exposed in the frontend
✅ **Professional** - Custom email templates with your branding

## Troubleshooting

- **Form not sending**: Check that Service ID, Template ID, and Public Key are correct
- **Emails not received**: Check spam folder and verify Gmail service connection
- **CORS errors**: EmailJS handles CORS automatically, but check browser console for errors

## Security Notes

- The Public Key is safe to use in frontend code
- Your Gmail password is never exposed
- EmailJS handles authentication securely through OAuth