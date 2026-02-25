import { NextResponse } from "next/server";
import { Resend } from "resend";
import twilio from "twilio";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

const twilioClient =
  process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN
    ? twilio(
        process.env.TWILIO_ACCOUNT_SID,
        process.env.TWILIO_AUTH_TOKEN
      )
    : null;

type OrderItem = {
  name: string;
  quantity: number;
  price: number;
  size?: string;
  color?: string;
};

type RequestBody = {
  orderNumber: string;
  email: string;
  fullName: string;
  phone: string;
  total: number;
  items: OrderItem[];
  deliveryMethod: "standard" | "express" | "collect";
  storeName?: string;
  storeAddress?: string;
};

function formatZAR(amount: number): string {
  return new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
    minimumFractionDigits: 2,
  }).format(amount);
}

function buildEmailHtml(data: RequestBody): string {
  const itemsList = data.items
    .map(
      (i) =>
        `<li>${i.name} × ${i.quantity} — ${formatZAR(i.price * i.quantity)}</li>`
    )
    .join("");
  const collectInfo =
    data.deliveryMethod === "collect" && data.storeName
      ? `
        <p><strong>Collection store:</strong> ${data.storeName}${data.storeAddress ? `<br/>${data.storeAddress}` : ""}</p>
        <p>Your order will be ready for collection in 2–3 business days.</p>
      `
      : `
        <p>Your order will be delivered in ${data.deliveryMethod === "express" ? "1–2" : "3–5"} business days.</p>
      `;
  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>Order Confirmation</title></head>
<body style="font-family: system-ui, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #1a1a1a;">
  <h1 style="font-family: Georgia, serif; color: #1a1a1a;">Thank you for your order</h1>
  <p>Hi ${data.fullName || "there"},</p>
  <p>Your order has been confirmed.</p>
  <p><strong>Order number:</strong> ${data.orderNumber}</p>
  <p><strong>Total:</strong> ${formatZAR(data.total)}</p>
  <h2 style="font-size: 1rem; margin-top: 24px;">Order items</h2>
  <ul style="list-style: none; padding: 0;">${itemsList}</ul>
  ${collectInfo}
  <p style="margin-top: 32px; color: #6b6b6b; font-size: 14px;">— OneStore</p>
</body>
</html>`;
}

function buildSmsBody(data: RequestBody): string {
  const collectInfo =
    data.deliveryMethod === "collect" && data.storeName
      ? ` Collect at ${data.storeName}. Ready in 2–3 business days.`
      : ` Delivery in ${data.deliveryMethod === "express" ? "1–2" : "3–5"} days.`;
  return `OneStore: Order ${data.orderNumber} confirmed. Total ${formatZAR(data.total)}.${collectInfo}`;
}

/** Normalise South African phone for Twilio: +27... */
function normalisePhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("27") && digits.length >= 11) {
    return `+${digits}`;
  }
  if (digits.startsWith("0") && digits.length === 10) {
    return `+27${digits.slice(1)}`;
  }
  if (digits.length === 9 && !digits.startsWith("0")) {
    return `+27${digits}`;
  }
  return `+${digits}`;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RequestBody;
    const { orderNumber, email, fullName, phone, total, items } = body;

    if (!orderNumber || !email) {
      return NextResponse.json(
        { error: "Missing orderNumber or email" },
        { status: 400 }
      );
    }

    const results: { email?: string; sms?: string } = {};

    if (resend) {
      const from = process.env.RESEND_FROM_EMAIL || "OneStore <onboarding@resend.dev>";
      const { error } = await resend.emails.send({
        from,
        to: email,
        subject: `Order ${orderNumber} confirmed — OneStore`,
        html: buildEmailHtml(body),
      });
      if (error) {
        console.error("Resend error:", error);
        results.email = `Failed: ${error.message}`;
      } else {
        results.email = "Sent";
      }
    }

    if (twilioClient && phone) {
      const twilioFrom = process.env.TWILIO_PHONE_NUMBER;
      if (twilioFrom) {
        try {
          await twilioClient.messages.create({
            body: buildSmsBody(body),
            from: twilioFrom,
            to: normalisePhone(phone),
          });
          results.sms = "Sent";
        } catch (err) {
          const msg = err instanceof Error ? err.message : "Unknown error";
          console.error("Twilio error:", err);
          results.sms = `Failed: ${msg}`;
        }
      }
    }

    return NextResponse.json({
      ok: true,
      ...results,
    });
  } catch (err) {
    console.error("Order confirmation error:", err);
    return NextResponse.json(
      { error: "Failed to send confirmation" },
      { status: 500 }
    );
  }
}
