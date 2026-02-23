import { NextRequest, NextResponse } from "next/server";

// This webhook receives inbound SMS messages from Twilio.
// Twilio will POST form-encoded data with fields like:
//   From, To, Body, MessageSid, etc.
export async function POST(req: NextRequest) {
  const formData = await req.formData();

  const from = formData.get("From") as string;
  const body = formData.get("Body") as string;

  console.log(`Received SMS from ${from}: ${body}`);

  // TODO: Look up or create the user in Supabase
  // TODO: Fetch conversation history from Supabase
  // TODO: Call Claude via lib/claude.ts to generate a reply
  // TODO: Save the new message + reply to Supabase
  // TODO: Send the reply back via Twilio

  // Respond with empty TwiML so Twilio doesn't send a default reply
  return new NextResponse(
    `<?xml version="1.0" encoding="UTF-8"?><Response></Response>`,
    {
      status: 200,
      headers: { "Content-Type": "text/xml" },
    }
  );
}
