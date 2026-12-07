import nodemailer from "nodemailer";
import env from 'dotenv';
env.config()

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com", // Replace with your SMTP server address
  port: 465,
//   requireTLS:true,
  secure: true, // Set to true for implicit TLS/SSL, or false for STARTTLS
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_USER_PASSWORD,
  },
});


export async function sendLoginMail(name, to) {
    try{
        // check smtp connection done or not 
        let smtpConnection = await transporter.verify();
        console.log(smtpConnection);
       let info = await  transporter.sendMail({
            from: `"Your App Name" <${process.env.GMAIL_USER}>`, // Sender address
            to, // Recipient(s) (e.g., "user@example.com")
            subject:"User logged in", // Subject line
html: `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>

    <body style="margin:0; padding:0; background-color:#f4f6f9; font-family:Arial, Helvetica, sans-serif;">

        <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f4f6f9; padding:40px 15px;">
            <tr>
                <td align="center">

                    <table width="100%" cellpadding="0" cellspacing="0" border="0"
                        style="max-width:550px; background-color:#ffffff; border-radius:12px; overflow:hidden;">

                        <!-- Header -->
                        <tr>
                            <td style="background-color:#171717; padding:30px; text-align:center;">
                                <h1 style="margin:0; color:#ffffff; font-size:25px;">
                                    Pari's Blog
                                </h1>
                                <p style="margin:8px 0 0; color:#bdbdbd; font-size:13px;">
                                    Account Security Notification
                                </p>
                            </td>
                        </tr>

                        <!-- Content -->
                        <tr>
                            <td style="padding:35px 30px;">

                                <h2 style="color:#222222; font-size:22px; margin:0 0 15px;">
                                    Hello ${name},
                                </h2>

                                <p style="color:#555555; font-size:15px; line-height:1.7;">
                                    We noticed a successful login to your
                                    <strong>Pari's Blog</strong> account.
                                    This is a notification to keep you informed
                                    about your account activity.
                                </p>

                                <!-- Login Status -->
                                <table width="100%" cellpadding="0" cellspacing="0"
                                    style="background-color:#f0fdf4; border:1px solid #bbf7d0; border-radius:8px; margin:25px 0;">
                                    <tr>
                                        <td style="padding:18px;">
                                            <p style="margin:0; color:#15803d; font-size:14px; font-weight:bold;">
                                                ✓ Successful Login
                                            </p>
                                            <p style="margin:8px 0 0; color:#166534; font-size:13px;">
                                                Your account was accessed successfully.
                                            </p>
                                        </td>
                                    </tr>
                                </table>

                                <p style="color:#555555; font-size:14px; line-height:1.7;">
                                    If this login was made by you, no further action
                                    is required.
                                </p>

                                <p style="color:#555555; font-size:14px; line-height:1.7;">
                                    If you don't recognize this activity, we recommend
                                    changing your password immediately and securing
                                    your account.
                                </p>

                                <p style="color:#333333; font-size:14px; margin-top:30px;">
                                    Best Regards,<br>
                                    <strong>Pari's Blog Security Team</strong>
                                </p>

                            </td>
                        </tr>

                        <!-- Footer -->
                        <tr>
                            <td style="background-color:#f8fafc; padding:20px 30px; text-align:center; border-top:1px solid #eeeeee;">
                                <p style="margin:0; color:#888888; font-size:12px;">
                                    This is an automated security notification.
                                </p>
                                <p style="margin:8px 0 0; color:#aaaaaa; font-size:11px;">
                                    © ${new Date().getFullYear()} Pari's Blog. All rights reserved.
                                </p>
                            </td>
                        </tr>

                    </table>

                </td>
            </tr>
        </table>

    </body>
    </html>
    `    
        })
        return {
            "status":true,
            "message":"email sent succussfully!",
            "data": info.messageId
        }
    }catch(err){
        console.log(err);
    }
    
}

