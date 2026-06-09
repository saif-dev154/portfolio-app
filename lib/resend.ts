import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendContactEmail(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<void> {
  const date = new Date().toLocaleDateString("en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });

  await resend.emails.send({
    from: "Portfolio Contact <onboarding@resend.dev>",
    to: process.env.CONTACT_EMAIL!,
    replyTo: data.email,
    subject: `New Message: ${data.subject}`,
    html: `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>New Portfolio Message</title>
</head>
<body style="margin:0;padding:0;background:#0b0d0e;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0b0d0e;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

          <!-- Header -->
          <tr>
            <td style="background:#0f1214;border-radius:12px 12px 0 0;padding:32px 40px;border-bottom:3px solid #1f5faa;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <span style="font-size:24px;font-weight:700;color:#fff;letter-spacing:1px;font-family:'Segoe UI',Arial,sans-serif;">
                      Saif<span style="color:#1f5faa;">.</span>
                    </span>
                    <p style="margin:6px 0 0 0;font-size:12px;color:#555;letter-spacing:2px;text-transform:uppercase;">
                      Portfolio Contact Form
                    </p>
                  </td>
                  <td align="right">
                    <span style="background:rgba(31,95,170,0.15);color:#4a8fe0;font-size:11px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;padding:6px 14px;border-radius:100px;border:1px solid rgba(31,95,170,0.3);">
                      New Message
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="background:#0f1214;padding:40px;">

              <!-- Sender info -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background:#12171a;border-radius:10px;margin-bottom:28px;overflow:hidden;">
                <tr>
                  <td style="padding:24px 28px;">
                    <p style="margin:0 0 20px 0;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#444;">Sender Details</p>
                    <table width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                          <span style="font-size:11px;color:#555;letter-spacing:1px;text-transform:uppercase;">Name</span>
                          <p style="margin:4px 0 0 0;font-size:15px;color:#eee;font-weight:600;">${data.name}</p>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                          <span style="font-size:11px;color:#555;letter-spacing:1px;text-transform:uppercase;">Email</span>
                          <p style="margin:4px 0 0 0;font-size:15px;color:#4a8fe0;font-weight:500;">
                            <a href="mailto:${data.email}" style="color:#4a8fe0;text-decoration:none;">${data.email}</a>
                          </p>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:8px 0;">
                          <span style="font-size:11px;color:#555;letter-spacing:1px;text-transform:uppercase;">Subject</span>
                          <p style="margin:4px 0 0 0;font-size:15px;color:#eee;font-weight:600;">${data.subject}</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Message -->
              <p style="margin:0 0 12px 0;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#444;">Message</p>
              <div style="background:#12171a;border-radius:10px;padding:24px 28px;border-left:3px solid #1f5faa;">
                <p style="margin:0;font-size:15px;color:#aaa;line-height:1.9;white-space:pre-wrap;">${data.message.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>
              </div>

              <!-- Reply button -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-top:32px;">
                <tr>
                  <td align="center">
                    <a href="mailto:${data.email}?subject=Re: ${encodeURIComponent(data.subject)}"
                       style="display:inline-block;background:#1f5faa;color:#fff;text-decoration:none;font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase;padding:14px 36px;border-radius:4px;">
                      Reply to ${data.name}
                    </a>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#0a0c0d;border-radius:0 0 12px 12px;padding:20px 40px;border-top:1px solid rgba(255,255,255,0.05);">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <p style="margin:0;font-size:11px;color:#444;letter-spacing:1px;">
                      Received on <strong style="color:#555;">${date}</strong>
                    </p>
                  </td>
                  <td align="right">
                    <p style="margin:0;font-size:11px;color:#444;">
                      <a href="https://saif-dev.vercel.app" style="color:#1f5faa;text-decoration:none;">saif-dev.vercel.app</a>
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`,
  });
}

export default resend;
