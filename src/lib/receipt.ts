import { formatPrice } from "@/content/services";
import { sendEmail } from "@/lib/email";
import { SITE_ORIGIN } from "@/lib/site";

const billingEmail = "billing@nxthxnael.dev";

export type Receipt = {
  to: string;
  /** In minor units, as Paystack sends it. */
  amount: number;
  currency: string;
  reference: string;
  /** What was paid for, such as "Starter Site". Payment links don't say. */
  item?: string;
  /** One line under the amount. */
  note: string;
  /** Paystack's name for the payment method, such as "mobile_money". */
  channel?: string;
  paidAt?: string;
};

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

/** The receipt as an email: tables and inline styles, because mail apps need them. */
export function renderReceipt(receipt: Receipt) {
  const price = formatPrice(receipt.amount, receipt.currency);
  const method = receipt.channel?.replace(/_/g, " ");
  const rows = [
    ...(receipt.item ? [["For", receipt.item]] : []),
    [
      "Date",
      new Intl.DateTimeFormat("en-KE", {
        dateStyle: "long",
        timeStyle: "short",
        timeZone: "Africa/Nairobi",
      }).format(receipt.paidAt ? new Date(receipt.paidAt) : new Date()),
    ],
    ...(method
      ? [["Paid by", method[0].toUpperCase() + method.slice(1)]]
      : []),
    ["Reference", receipt.reference],
  ];

  const text = [
    `I received your payment of ${price}.`,
    receipt.note,
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Questions about this payment? Reply to this email.",
    "",
    "Nathanael Mutua",
    SITE_ORIGIN,
  ].join("\n");

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<meta name="color-scheme" content="light">
<title>Receipt from Nathanael Mutua</title>
</head>
<body style="margin:0;padding:0;background:#f5f5fb;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5fb;font-family:Inter,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;color:#11122b;">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:16px;">
<tr><td style="background:#4338ca;border-radius:16px 16px 0 0;padding:28px 32px;color:#ffffff;">
<p style="margin:0;font-size:16px;font-weight:700;">nxthxnael</p>
<p style="margin:28px 0 0;font-size:16px;line-height:24px;">I received your payment of</p>
<p style="margin:4px 0 0;font-size:40px;line-height:48px;font-weight:700;">${escapeHtml(price)}</p>
</td></tr>
<tr><td style="padding:28px 32px 32px;">
<p style="margin:0 0 20px;font-size:16px;line-height:24px;">${escapeHtml(receipt.note)}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;line-height:20px;">
${rows
  .map(
    ([label, value]) =>
      `<tr><td style="border-top:1px solid #e3e3f0;padding:12px 16px 12px 0;color:#5b5d78;vertical-align:top;">${label}</td><td align="right" style="border-top:1px solid #e3e3f0;padding:12px 0;word-break:break-word;">${escapeHtml(value)}</td></tr>`,
  )
  .join("\n")}
</table>
<p style="margin:20px 0 0;font-size:14px;line-height:20px;color:#5b5d78;">Questions about this payment? Reply to this email.</p>
</td></tr>
</table>
<p style="margin:20px 0 0;font-size:13px;line-height:20px;color:#5b5d78;">Nathanael Mutua, Nairobi<br><a href="${SITE_ORIGIN}" style="color:#4338ca;">nxthxnael.dev</a></p>
</td></tr>
</table>
</body>
</html>`;

  return { subject: `Receipt from Nathanael Mutua: ${price}`, text, html };
}

/** Emails the payer their receipt. Throws if Resend doesn't accept it. */
export function sendReceipt(receipt: Receipt) {
  return sendEmail(
    {
      from: `Nathanael Mutua <${billingEmail}>`,
      to: receipt.to,
      reply_to: billingEmail,
      ...renderReceipt(receipt),
    },
    `receipt-${receipt.reference}`,
  );
}
