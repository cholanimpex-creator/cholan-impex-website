import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

interface RfqPayload {
  reference: string;
  fullName: string;
  companyName: string;
  businessEmail: string;
  contactNumber: string;
  destinationCountry: string;
  interestedProduct: string;
  requiredQuantity: string;
  quantityUnit: string;
  requiredGrade?: string;
  packagingRequirements?: string;
  additionalRequirements?: string;
  b2bConsent?: string;
  _company_website?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function cleanText(value: unknown, maxLength = 500): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function buildClientEmailHtml(data: {
  reference: string;
  fullName: string;
  companyName: string;
  businessEmail: string;
  contactNumber: string;
  destinationCountry: string;
  interestedProduct: string;
  quantityDisplay: string;
  requiredGrade: string;
  packagingRequirements: string;
  additionalRequirements: string;
}): string {
  const e = {
    reference: escapeHtml(data.reference),
    fullName: escapeHtml(data.fullName),
    companyName: escapeHtml(data.companyName),
    destinationCountry: escapeHtml(data.destinationCountry),
    interestedProduct: escapeHtml(data.interestedProduct),
    quantityDisplay: escapeHtml(data.quantityDisplay),
    requiredGrade: escapeHtml(data.requiredGrade || "To be discussed"),
    packagingRequirements: escapeHtml(data.packagingRequirements || "Standard export packaging"),
    additionalRequirements: escapeHtml(data.additionalRequirements || "None specified"),
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Thank You for Reaching Cholan Impex</title>
  <style>
    @media only screen and (max-width: 600px) {
      .outer-pad { padding: 16px 8px !important; }
      .email-container { width: 100% !important; border-radius: 12px !important; }
      .header-pad { padding: 24px 20px !important; }
      .section-pad { padding-left: 20px !important; padding-right: 20px !important; }
      .stack-col { display: block !important; width: 100% !important; text-align: left !important; padding-left: 0 !important; padding-right: 0 !important; }
      .ref-badge-cell { padding-top: 14px !important; }
      .header-title { font-size: 22px !important; }
      .kv-label { width: 42% !important; font-size: 11px !important; padding: 10px 12px !important; }
      .kv-value { font-size: 12.5px !important; padding: 10px 12px !important; word-break: break-word !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:#F5F0E6;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;color:#173D32;-webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" class="outer-pad" style="background-color:#F5F0E6;padding:36px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" class="email-container" style="max-width:620px;background-color:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #E2D9C8;box-shadow:0 12px 32px rgba(23,61,50,0.08);">
          
          <!-- Top Heritage Header -->
          <tr>
            <td class="header-pad" style="background-color:#173D32;padding:32px 40px 28px;text-align:left;border-bottom:3px solid #C6A15B;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td class="stack-col" style="vertical-align:middle;">
                    <table role="presentation" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="padding-right:14px;vertical-align:middle;">
                          <img src="https://cholanimpex.com/images/logo/logo.svg" alt="Cholan Impex" width="52" height="52" style="display:block;width:52px;height:52px;object-fit:contain;border-radius:999px;background-color:#FFFFFF;padding:4px;" />
                        </td>
                        <td style="vertical-align:middle;">
                          <p style="margin:0 0 4px;font-size:11px;letter-spacing:2.4px;text-transform:uppercase;color:#C6A15B;font-weight:700;">
                            Cholan Impex Private Limited
                          </p>
                          <h1 class="header-title" style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:26px;line-height:1.2;font-weight:400;color:#F5F0E6;">
                            Thank you for reaching us.
                          </h1>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td align="right" valign="top" class="stack-col ref-badge-cell" style="padding-left:12px;">
                    <span style="display:inline-block;padding:6px 12px;border-radius:999px;border:1px solid rgba(198,161,91,0.5);background-color:rgba(198,161,91,0.12);color:#F5F0E6;font-size:11px;font-weight:600;letter-spacing:0.8px;white-space:nowrap;">
                      ${e.reference}
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Greeting & 24-Hour Promise -->
          <tr>
            <td class="section-pad" style="padding:36px 40px 24px;">
              <p style="margin:0 0 16px;font-size:15px;line-height:1.7;color:#38271F;">
                Dear <strong style="color:#173D32;">${e.fullName}</strong>,
              </p>
              <p style="margin:0 0 20px;font-size:15px;line-height:1.7;color:#38271F;">
                Thank you for contacting <strong>Cholan Impex</strong> regarding your sourcing requirements for <strong>${e.companyName}</strong>. We have received your Request for Quotation and logged it under reference <strong>${e.reference}</strong>.
              </p>

              <!-- 24h SLA Highlight Box -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:24px 0;background-color:#F5F0E6;border-left:4px solid #C6A15B;border-radius:0 12px 12px 0;">
                <tr>
                  <td style="padding:18px 22px;">
                    <p style="margin:0 0 4px;font-size:11px;letter-spacing:1.8px;text-transform:uppercase;color:#A88442;font-weight:700;">
                      Export Desk Response Commitment
                    </p>
                    <p style="margin:0;font-size:14px;line-height:1.6;color:#173D32;font-weight:500;">
                      Our export team is reviewing your product specifications and will contact you within <strong>24 hours</strong> with tailored commercial terms, grade availability, and sample options.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Enquiry Summary Table -->
          <tr>
            <td class="section-pad" style="padding:0 40px 32px;">
              <p style="margin:0 0 12px;font-size:11px;letter-spacing:1.8px;text-transform:uppercase;color:#5C4940;font-weight:700;">
                Your Enquiry Summary
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #E8E0D2;border-radius:12px;overflow:hidden;border-collapse:separate;">
                <tr>
                  <td class="kv-label" style="padding:12px 16px;background-color:#FAF7F1;border-bottom:1px solid #E8E0D2;font-size:12px;color:#5C4940;width:38%;font-weight:600;">Interested Product</td>
                  <td class="kv-value" style="padding:12px 16px;background-color:#FFFFFF;border-bottom:1px solid #E8E0D2;font-size:13px;color:#173D32;font-weight:600;word-break:break-word;">${e.interestedProduct}</td>
                </tr>
                <tr>
                  <td class="kv-label" style="padding:12px 16px;background-color:#FAF7F1;border-bottom:1px solid #E8E0D2;font-size:12px;color:#5C4940;font-weight:600;">Required Quantity</td>
                  <td class="kv-value" style="padding:12px 16px;background-color:#FFFFFF;border-bottom:1px solid #E8E0D2;font-size:13px;color:#173D32;word-break:break-word;">${e.quantityDisplay}</td>
                </tr>
                <tr>
                  <td class="kv-label" style="padding:12px 16px;background-color:#FAF7F1;border-bottom:1px solid #E8E0D2;font-size:12px;color:#5C4940;font-weight:600;">Required Grade</td>
                  <td class="kv-value" style="padding:12px 16px;background-color:#FFFFFF;border-bottom:1px solid #E8E0D2;font-size:13px;color:#173D32;word-break:break-word;">${e.requiredGrade}</td>
                </tr>
                <tr>
                  <td class="kv-label" style="padding:12px 16px;background-color:#FAF7F1;border-bottom:1px solid #E8E0D2;font-size:12px;color:#5C4940;font-weight:600;">Destination Country</td>
                  <td class="kv-value" style="padding:12px 16px;background-color:#FFFFFF;border-bottom:1px solid #E8E0D2;font-size:13px;color:#173D32;word-break:break-word;">${e.destinationCountry}</td>
                </tr>
                <tr>
                  <td class="kv-label" style="padding:12px 16px;background-color:#FAF7F1;border-bottom:1px solid #E8E0D2;font-size:12px;color:#5C4940;font-weight:600;">Packaging</td>
                  <td class="kv-value" style="padding:12px 16px;background-color:#FFFFFF;border-bottom:1px solid #E8E0D2;font-size:13px;color:#173D32;word-break:break-word;">${e.packagingRequirements}</td>
                </tr>
                <tr>
                  <td class="kv-label" style="padding:12px 16px;background-color:#FAF7F1;font-size:12px;color:#5C4940;font-weight:600;">Additional Notes</td>
                  <td class="kv-value" style="padding:12px 16px;background-color:#FFFFFF;font-size:13px;color:#38271F;line-height:1.5;word-break:break-word;">${e.additionalRequirements}</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td class="section-pad" style="background-color:#0F2B23;padding:28px 40px;color:#EAE2D3;">
              <p style="margin:0 0 6px;font-family:Georgia,'Times New Roman',serif;font-size:16px;color:#F5F0E6;">
                Cholan Impex Private Limited
              </p>
              <p style="margin:0 0 14px;font-size:12px;line-height:1.6;color:#C8BFAE;">
                126/2-02 (269/02-2), Thambu Chetty Street, George Town, Chennai – 600001, India
              </p>
              <p style="margin:0;font-size:12px;line-height:1.7;color:#C6A15B;">
                Email: <a href="mailto:info@cholanimpex.com" style="color:#F5F0E6;text-decoration:underline;">info@cholanimpex.com</a> &nbsp;·&nbsp;
                Phone: <a href="tel:+919840467722" style="color:#F5F0E6;text-decoration:none;">+91 98404 67722</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildInternalEmailHtml(data: {
  reference: string;
  timestamp: string;
  fullName: string;
  companyName: string;
  businessEmail: string;
  contactNumber: string;
  destinationCountry: string;
  interestedProduct: string;
  quantityDisplay: string;
  requiredGrade: string;
  packagingRequirements: string;
  additionalRequirements: string;
}): string {
  const e = {
    reference: escapeHtml(data.reference),
    timestamp: escapeHtml(data.timestamp),
    fullName: escapeHtml(data.fullName),
    companyName: escapeHtml(data.companyName),
    businessEmail: escapeHtml(data.businessEmail),
    contactNumber: escapeHtml(data.contactNumber),
    destinationCountry: escapeHtml(data.destinationCountry),
    interestedProduct: escapeHtml(data.interestedProduct),
    quantityDisplay: escapeHtml(data.quantityDisplay),
    requiredGrade: escapeHtml(data.requiredGrade || "To be discussed"),
    packagingRequirements: escapeHtml(data.packagingRequirements || "Standard export packaging"),
    additionalRequirements: escapeHtml(data.additionalRequirements || "None specified"),
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Client Enquiry — ${e.reference}</title>
  <style>
    @media only screen and (max-width: 600px) {
      .outer-pad { padding: 16px 8px !important; }
      .email-container { width: 100% !important; border-radius: 12px !important; }
      .header-pad { padding: 24px 20px !important; }
      .section-pad { padding-left: 20px !important; padding-right: 20px !important; }
      .metric-col { display: block !important; width: 100% !important; padding-right: 0 !important; padding-bottom: 12px !important; }
      .metric-col-last { padding-bottom: 0 !important; }
      .header-title { font-size: 20px !important; }
      .kv-label { width: 42% !important; font-size: 11px !important; padding: 10px 12px !important; }
      .kv-value { font-size: 12.5px !important; padding: 10px 12px !important; word-break: break-word !important; }
      .cta-btn { display: block !important; text-align: center !important; width: 100% !important; box-sizing: border-box !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:#F2EFE9;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;color:#173D32;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" class="outer-pad" style="background-color:#F2EFE9;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" class="email-container" style="max-width:640px;background-color:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #DFD7C8;box-shadow:0 10px 28px rgba(23,61,50,0.08);">
          
          <!-- Alert Banner -->
          <tr>
            <td class="header-pad" style="background-color:#173D32;padding:28px 36px;border-bottom:4px solid #C6A15B;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="padding-right:14px;vertical-align:middle;width:52px;">
                    <img src="https://cholanimpex.com/images/logo/logo.svg" alt="Cholan Impex" width="48" height="48" style="display:block;width:48px;height:48px;object-fit:contain;border-radius:999px;background-color:#FFFFFF;padding:4px;" />
                  </td>
                  <td style="vertical-align:middle;">
                    <p style="margin:0 0 6px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#C6A15B;font-weight:700;">
                      New Client Reaching Us · Website RFQ
                    </p>
                    <h1 class="header-title" style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:23px;font-weight:400;color:#F5F0E6;line-height:1.3;">
                      ${e.companyName} — ${e.interestedProduct}
                    </h1>
                    <p style="margin:6px 0 0;font-size:12px;color:#D6CEC0;">
                      Reference: <strong style="color:#FFFFFF;">${e.reference}</strong> &nbsp;·&nbsp; Submitted: ${e.timestamp}
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Quick Key Metrics Strip -->
          <tr>
            <td class="section-pad" style="background-color:#FAF7F1;padding:18px 36px;border-bottom:1px solid #E8E0D2;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td width="34%" class="metric-col" style="padding-right:10px;vertical-align:top;">
                    <p style="margin:0 0 2px;font-size:10px;letter-spacing:1.4px;text-transform:uppercase;color:#5C4940;font-weight:700;">Product</p>
                    <p style="margin:0;font-size:14px;color:#173D32;font-weight:700;">${e.interestedProduct}</p>
                  </td>
                  <td width="33%" class="metric-col" style="padding-right:10px;vertical-align:top;">
                    <p style="margin:0 0 2px;font-size:10px;letter-spacing:1.4px;text-transform:uppercase;color:#5C4940;font-weight:700;">Quantity</p>
                    <p style="margin:0;font-size:14px;color:#173D32;font-weight:700;">${e.quantityDisplay}</p>
                  </td>
                  <td width="33%" class="metric-col metric-col-last" style="vertical-align:top;">
                    <p style="margin:0 0 2px;font-size:10px;letter-spacing:1.4px;text-transform:uppercase;color:#5C4940;font-weight:700;">Destination</p>
                    <p style="margin:0;font-size:14px;color:#173D32;font-weight:700;">${e.destinationCountry}</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Client Details -->
          <tr>
            <td class="section-pad" style="padding:28px 36px 12px;">
              <p style="margin:0 0 12px;font-size:11px;letter-spacing:1.8px;text-transform:uppercase;color:#A88442;font-weight:700;">
                Client Contact Details
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #E8E0D2;border-radius:10px;overflow:hidden;border-collapse:separate;">
                <tr>
                  <td class="kv-label" style="padding:11px 15px;background-color:#FAF7F1;border-bottom:1px solid #E8E0D2;font-size:12px;color:#5C4940;width:36%;font-weight:600;">Full Name</td>
                  <td class="kv-value" style="padding:11px 15px;border-bottom:1px solid #E8E0D2;font-size:13px;color:#173D32;font-weight:600;word-break:break-word;">${e.fullName}</td>
                </tr>
                <tr>
                  <td class="kv-label" style="padding:11px 15px;background-color:#FAF7F1;border-bottom:1px solid #E8E0D2;font-size:12px;color:#5C4940;font-weight:600;">Company Name</td>
                  <td class="kv-value" style="padding:11px 15px;border-bottom:1px solid #E8E0D2;font-size:13px;color:#173D32;word-break:break-word;">${e.companyName}</td>
                </tr>
                <tr>
                  <td class="kv-label" style="padding:11px 15px;background-color:#FAF7F1;border-bottom:1px solid #E8E0D2;font-size:12px;color:#5C4940;font-weight:600;">Business Email</td>
                  <td class="kv-value" style="padding:11px 15px;border-bottom:1px solid #E8E0D2;font-size:13px;word-break:break-all;"><a href="mailto:${e.businessEmail}" style="color:#173D32;font-weight:600;text-decoration:underline;">${e.businessEmail}</a></td>
                </tr>
                <tr>
                  <td class="kv-label" style="padding:11px 15px;background-color:#FAF7F1;border-bottom:1px solid #E8E0D2;font-size:12px;color:#5C4940;font-weight:600;">Phone / WhatsApp</td>
                  <td class="kv-value" style="padding:11px 15px;border-bottom:1px solid #E8E0D2;font-size:13px;color:#173D32;word-break:break-word;">${e.contactNumber}</td>
                </tr>
                <tr>
                  <td class="kv-label" style="padding:11px 15px;background-color:#FAF7F1;font-size:12px;color:#5C4940;font-weight:600;">Destination Country</td>
                  <td class="kv-value" style="padding:11px 15px;font-size:13px;color:#173D32;word-break:break-word;">${e.destinationCountry}</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Requirement Details -->
          <tr>
            <td class="section-pad" style="padding:16px 36px 28px;">
              <p style="margin:0 0 12px;font-size:11px;letter-spacing:1.8px;text-transform:uppercase;color:#A88442;font-weight:700;">
                Trade &amp; Specification Brief
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #E8E0D2;border-radius:10px;overflow:hidden;border-collapse:separate;">
                <tr>
                  <td class="kv-label" style="padding:11px 15px;background-color:#FAF7F1;border-bottom:1px solid #E8E0D2;font-size:12px;color:#5C4940;width:36%;font-weight:600;">Required Grade</td>
                  <td class="kv-value" style="padding:11px 15px;border-bottom:1px solid #E8E0D2;font-size:13px;color:#173D32;word-break:break-word;">${e.requiredGrade}</td>
                </tr>
                <tr>
                  <td class="kv-label" style="padding:11px 15px;background-color:#FAF7F1;border-bottom:1px solid #E8E0D2;font-size:12px;color:#5C4940;font-weight:600;">Packaging</td>
                  <td class="kv-value" style="padding:11px 15px;border-bottom:1px solid #E8E0D2;font-size:13px;color:#173D32;word-break:break-word;">${e.packagingRequirements}</td>
                </tr>
                <tr>
                  <td class="kv-label" style="padding:11px 15px;background-color:#FAF7F1;font-size:12px;color:#5C4940;font-weight:600;">Additional Notes</td>
                  <td class="kv-value" style="padding:11px 15px;font-size:13px;color:#38271F;line-height:1.5;word-break:break-word;">${e.additionalRequirements}</td>
                </tr>
              </table>

              <!-- Reply Action -->
              <div style="margin-top:24px;text-align:left;">
                <a class="cta-btn" href="mailto:${e.businessEmail}?subject=${encodeURIComponent(`Re: Cholan Impex Quotation ${data.reference} — ${data.interestedProduct}`)}" style="display:inline-block;background-color:#C6A15B;color:#173D32;text-decoration:none;font-size:13px;font-weight:700;padding:12px 24px;border-radius:999px;">
                  Reply to ${e.fullName}
                </a>
              </div>
            </td>
          </tr>

          <!-- Footer Note -->
          <tr>
            <td class="section-pad" style="background-color:#FAF7F1;padding:16px 36px;border-top:1px solid #E8E0D2;font-size:11px;color:#5C4940;">
              Sent automatically from the Cholan Impex website contact form. An acknowledgement email was also dispatched to ${e.businessEmail} with a 24-hour response commitment.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  const resendApiKey = Deno.env.get("RESEND_API_KEY");
  if (!resendApiKey) {
    return new Response(
      JSON.stringify({ error: "Email service is not configured on the server." }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  }

  let body: RfqPayload;
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON payload." }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  // Honeypot check
  if (cleanText(body._company_website, 100)) {
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  const reference = cleanText(body.reference, 40) || `CI-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
  const fullName = cleanText(body.fullName, 120);
  const companyName = cleanText(body.companyName, 160);
  const businessEmail = cleanText(body.businessEmail, 160);
  const contactNumber = cleanText(body.contactNumber, 40);
  const destinationCountry = cleanText(body.destinationCountry, 100);
  const interestedProduct = cleanText(body.interestedProduct, 160);
  const requiredQuantity = cleanText(body.requiredQuantity, 60);
  const quantityUnit = cleanText(body.quantityUnit, 30) || "MT";
  const requiredGrade = cleanText(body.requiredGrade, 160);
  const packagingRequirements = cleanText(body.packagingRequirements, 300);
  const additionalRequirements = cleanText(body.additionalRequirements, 1500);

  if (
    fullName.length < 2 ||
    companyName.length < 2 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(businessEmail) ||
    !contactNumber ||
    destinationCountry.length < 2 ||
    !interestedProduct ||
    !requiredQuantity
  ) {
    return new Response(
      JSON.stringify({ error: "Please complete all required enquiry fields." }),
      {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  }

  const quantityDisplay = `${requiredQuantity} ${quantityUnit}`;
  const timestamp = new Date().toUTCString();
  const fromAddress = Deno.env.get("RESEND_FROM_EMAIL") || "Cholan Impex <info@resend.cholanimpex.com>";
  const internalRecipient = "cholanimpex@gmail.com";

  const clientHtml = buildClientEmailHtml({
    reference,
    fullName,
    companyName,
    businessEmail,
    contactNumber,
    destinationCountry,
    interestedProduct,
    quantityDisplay,
    requiredGrade,
    packagingRequirements,
    additionalRequirements,
  });

  const internalHtml = buildInternalEmailHtml({
    reference,
    timestamp,
    fullName,
    companyName,
    businessEmail,
    contactNumber,
    destinationCountry,
    interestedProduct,
    quantityDisplay,
    requiredGrade,
    packagingRequirements,
    additionalRequirements,
  });

  const sendEmail = async (payload: Record<string, unknown>) => {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      console.error("Resend API error:", response.status, JSON.stringify(result));
      throw new Error(result?.message || `Resend API error (${response.status})`);
    }
    return result;
  };

  try {
    const [internalResult, clientResult] = await Promise.all([
      sendEmail({
        from: fromAddress,
        to: [internalRecipient],
        reply_to: businessEmail,
        subject: `New Client Enquiry (${reference}) — ${companyName} · ${interestedProduct}`,
        html: internalHtml,
      }),
      sendEmail({
        from: fromAddress,
        to: [businessEmail],
        reply_to: "info@cholanimpex.com",
        subject: `Thank You for Reaching Cholan Impex — Enquiry Received (${reference})`,
        html: clientHtml,
      }),
    ]);

    return new Response(
      JSON.stringify({
        ok: true,
        reference,
        internalEmailId: internalResult?.id ?? null,
        clientEmailId: clientResult?.id ?? null,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to send email";
    return new Response(
      JSON.stringify({ error: message }),
      {
        status: 502,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  }
});
