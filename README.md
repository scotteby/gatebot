# SMS Gate Opener

A Vercel serverless function that listens for incoming Twilio SMS messages and triggers two IFTTT webhook events to open gates.

## How it works

1. Someone sends an SMS to your Twilio number
2. Twilio POSTs the message to this Vercel function
3. The function simultaneously calls two IFTTT webhooks:
   - `open_gate`
   - `open_side_gate`

## Setup

### 1. Deploy to Vercel

Connect this repo to Vercel via the Vercel dashboard (Import Project → GitHub repo).

### 2. Add Environment Variable in Vercel

In **Vercel Dashboard → Project → Settings → Environment Variables**, add:

| Name | Value |
|------|-------|
| `IFTTT_WEBHOOK_KEY` | Your IFTTT webhook key |

### 3. Configure Twilio

1. Go to **Twilio Console → Phone Numbers → Manage → Active numbers**
2. Click your number
3. Under **Messaging → A message comes in**, set:
   - **Webhook:** `https://your-app.vercel.app/api/sms`
   - **HTTP Method:** `POST`

### 4. Configure IFTTT

Make sure you have two IFTTT applets set up with Webhooks as the trigger:
- Event name: `open_gate`
- Event name: `open_side_gate`

The webhook payload includes:
- `value1` — sender's phone number
- `value2` — message body
- `value3` — timestamp (ISO 8601)

## Local Development

Create a `.env.local` file (never commit this):

```
IFTTT_WEBHOOK_KEY=your_key_here
```

Then use [ngrok](https://ngrok.com) to expose your local server and point Twilio at it for testing.
