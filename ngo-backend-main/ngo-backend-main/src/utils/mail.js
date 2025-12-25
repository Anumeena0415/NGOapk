import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

// Create a reusable transporter using environment variables
// Required envs: SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM
const transporter = nodemailer.createTransport({
	host: process.env.SMTP_HOST,
	port: Number(process.env.SMTP_PORT || 587),
	secure: process.env.SMTP_SECURE === "true", // true for 465, false for other ports
	auth: {
		user: process.env.SMTP_USER,
		pass: process.env.SMTP_PASS,
	},
});

// Verify transporter at startup to provide a clear error if SMTP credentials are invalid
transporter.verify().then(() => {
	console.log('Mail transporter verified');
}).catch((err) => {
	console.warn('Mail transporter verification failed:', err && err.message ? err.message : err);
});
export async function sendVolunteerWelcomeEmail({
	toEmail,
	fullName,
	email,
	password,
	volunteerId
}) {
	const from = process.env.SMTP_USER;
	const subject = "Welcome to Orbosis NGO - Your Volunteer Account";

	const html = `
		<div style="font-family: Arial, Helvetica, sans-serif; line-height: 1.6;">
			<h2>Welcome to Orbosis NGO, ${fullName || "Volunteer"}!</h2>

			<p>Your volunteer account has been created by the admin. You can now log in using the credentials below:</p>

			<ul>
				<li><strong>Volunteer ID:</strong> ${volunteerId}</li>
				<li><strong>Email:</strong> ${email}</li>
				<li><strong>Password:</strong> ${password}</li>
			</ul>

			<p>
				<strong>Note:</strong> Please keep your Volunteer ID safe. It may be required for future communication.
			</p>

			<p>For security, please log in and change your password immediately.</p>

			<p>Best regards,<br/>Orbosis NGO</p>
		</div>
	`;

	await transporter.sendMail({
		from,
		to: toEmail,
		subject,
		html,
	});
}

export async function sendMemberWelcomeEmail({ toEmail, fullName, email, password }) {
	const from = process.env.MAIL_FROM || process.env.SMTP_USER;
	const subject = "Welcome to Orbosis NGO - Your Member Account";
	const html = `
		<div style="font-family: Arial, Helvetica, sans-serif; line-height: 1.6;">
			<h2>Welcome to Orbosis NGO, ${fullName || "Member"}!</h2>
			<p>Your member account has been created by the admin. You can log in using the credentials below:</p>
			<ul>
				<li><strong>Email:</strong> ${email}</li>
				<li><strong>Password:</strong> ${password}</li>
			</ul>
			<p>Please change your password after first login for security.</p>
			<p>Best regards,<br/>Orbosis NGO</p>
		</div>
	`;

	await transporter.sendMail({
		from,
		to: toEmail,
		subject,
		html,
	});
}

export async function sendPasswordResetOtpEmail({ toEmail, fullName, otp }) {
	const from = process.env.MAIL_FROM || process.env.SMTP_USER;
	const subject = "Orbosis NGO - Password Reset OTP";

	const html = `
        <div style="font-family: Arial, Helvetica, sans-serif; padding: 20px; line-height: 1.7;">
            <h2 style="color: #4B0082;">Password Reset Request</h2>
            <p>Hello <strong>${fullName || "User"}</strong>,</p>
            <p>Your OTP to reset your password is:</p>

            <div style="margin: 20px 0; padding: 15px; background: #f4f4f4; border-radius: 8px;">
                <h1 style="letter-spacing: 6px; text-align:center; color:#000;">${otp}</h1>
            </div>

            <p style="color: red;"><strong>⚠ Do not share this OTP with anyone.</strong></p>
            <p>This OTP will expire in <strong>10 minutes</strong>.</p>

            <p>If you did not request a password reset, you can safely ignore this email.</p>

            <br/>
            <p>— <strong>Orbosis NGO Team</strong></p>
        </div>
    `;

	console.log("📧 Sending Password Reset OTP to:", toEmail);

	try {
		const result = await transporter.sendMail({
			from,
			to: toEmail,
			subject,
			html,
		});

		console.log("✅ OTP Email Sent Successfully to:", toEmail);
		return { success: true, info: result };

	} catch (err) {
		console.error("❌ OTP Email Sending Failed:", err);
		return { success: false, error: err };
	}
}


export async function sendContactUsEmail({ fullName, email, contactNumber, message }) {
	const to =  process.env.SMTP_USER;
;
	const from = process.env.MAIL_FROM || process.env.SMTP_USER;
	const subject = `New Contact Us message from ${fullName || email}`;
	const html = `
		<div style="font-family: Arial, Helvetica, sans-serif; line-height: 1.6;">
			<h2>Contact Us Submission</h2>
			<p><strong>Name:</strong> ${fullName || ''}</p>
			<p><strong>Email:</strong> ${email || ''}</p>
			<p><strong>Contact Number:</strong> ${contactNumber || ''}</p>
			<p><strong>Message:</strong></p>
			<p>${(message || '').replace(/\n/g, '<br/>')}</p>
		</div>
	`;

	await transporter.sendMail({
		from,
		to,
		subject,
		html,
	});
}

export async function sendEmail(to, subject, text) {
	const from = process.env.MAIL_FROM || process.env.SMTP_USER;
	await transporter.sendMail({
		from,
		to,
		subject,
		text
	});
}




export async function forSubscribe({ email }) {
	const to = process.env.MAIL_FROM || process.env.SMTP_USER;
	const from = email;
	const subject = `Subscribe from ${email}`;
	const html = `
		<div style="font-family: Arial, Helvetica, sans-serif; line-height: 1.6;">
			<h2>Contact Us Submission</h2>
			<p><strong>Email:</strong> ${email || ''}</p>
			<p><strong>Message:</strong></p>
			<p>Sbscribe form ${email}</p>
		</div>
	`;

	await transporter.sendMail({
		from,
		to,
		subject,
		html,
	});
}

// Volunteer Application Success Logic------
// export async function sendVolunteerRegistrationEmail({ toEmail, fullName, volunteerId }) {
// 	const from = process.env.MAIL_FROM || process.env.SMTP_USER;

// 	const subject = "🎉 Thank You for Registering as a Volunteer!";

// 	const html = `
// 		<div style="font-family: Arial, sans-serif; background:#f5f7ff; padding: 30px;">
// 			<div style="max-width: 600px; margin: auto; background:#ffffff; border-radius: 12px; padding: 30px; box-shadow: 0 4px 18px rgba(0,0,0,0.08);">

// 				<h2 style="text-align:center; color:#4A3AFF; margin-bottom: 10px;">
// 					🙌 Welcome to Orbosis Foundation!
// 				</h2>

// 				<p style="font-size: 16px; color:#444;">
// 					Hello <strong>${fullName}</strong>,
// 				</p>

// 				<p style="font-size: 15px; color:#555; line-height: 1.6;">
// 					Thank you for registering as a volunteer with us.  
// 					Your willingness to contribute means a lot!
// 				</p>

// 				<div style="margin: 25px 0; padding: 15px; border-left: 4px solid #4A3AFF; background:#f0f4ff; border-radius: 8px;">
// 					<p style="margin: 0; font-size: 15px;">
// 						<b>Your Volunteer ID:</b><br>
// 						<span style="font-family: monospace; font-size: 18px; color:#4A3AFF;">
// 							${volunteerId}
// 						</span>
// 					</p>
// 				</div>

// 				<p style="font-size: 15px; color:#555; line-height: 1.6;">
// 					Our team will review your application shortly.  
// 					You will receive another email once your application is <b>approved</b> or <b>rejected</b>.
// 				</p>

// 				<br>
// 				<p style="font-size: 15px; color:#333;">
// 					Warm regards,<br>
// 					<strong>Orbosis Foundation Team</strong>
// 				</p>

// 				<hr style="border: none; border-top: 1px solid #eee; margin: 25px 0;">

// 				<p style="font-size: 12px; color: #777; text-align:center;">
// 					This is an automated email. Please do not reply.
// 				</p>
// 			</div>
// 		</div>
// 	`;

// 	await transporter.sendMail({
// 		from,
// 		to: toEmail,
// 		subject,
// 		html,
// 	});
// }


export async function sendVolunteerApplicationReceivedEmail({ toEmail, fullName }) {
	const from = process.env.MAIL_FROM || process.env.SMTP_USER;

	const subject = "Volunteer Application Received – Orbosis NGO";

	const html = `
		<div style="font-family: Arial, sans-serif; padding: 20px; background:#f7f7ff;">
			<div style="max-width:600px; margin:auto; padding:20px; background:white; border-radius:10px;">
				
				<h2 style="color:#4A3AFF;">Thank You for Applying, ${fullName}!</h2>

				<p style="font-size:15px; color:#444; line-height:1.6;">
					We have successfully received your volunteer application.
				</p>

				<p style="font-size:15px; color:#555; line-height:1.6;">
					Our team will carefully review your application. Once approved, you will receive your login credentials.
				</p>

				<br>
				<p style="color:#333;">Warm regards,<br><strong>Orbosis Foundation Team</strong></p>

				<p style="font-size:12px; text-align:center; color:#777; margin-top:20px;">
					This is an automated email. Please do not reply.
				</p>
			</div>
		</div>
	`;

	await transporter.sendMail({ from, to: toEmail, subject, html });
}




// Volunteer Status Approve reject Logic------
// export async function sendVolunteerStatusEmail({ toEmail, fullName, status, volunteerId }) {
// 	const from = process.env.MAIL_FROM || process.env.SMTP_USER;
// 	const subject = `Your Volunteer Application has been ${status}`;

// 	const html = `
//         <div style="font-family: Arial, sans-serif; padding: 20px; line-height: 1.6;">
//             <h2>Hello ${fullName},</h2>

//             <p>Your volunteer application has been 
//                 <strong style="color:${status === "approved" ? "green" : "red"};">
//                     ${status.toUpperCase()}
//                 </strong>!
//             </p>

//             ${status === "approved"
// 			? `<p>We are thrilled to inform you that your application has been <strong>approved</strong>! 🎉</p>
//                    <p>Your Volunteer ID: <strong>${volunteerId}</strong></p>`
// 			: `<p>We appreciate your interest and hope to see you again.</p>`
// 		}

//             <br>
//             <p>Warm regards,<br>
//             <strong>Orbosis Foundation Team</strong></p>
//         </div>
//     `;

// 	await transporter.sendMail({
// 		from,
// 		to: toEmail,
// 		subject,
// 		html,
// 		text: ""
// 	});
// }

// Volunteer Rejection Email Logic ]]
export async function sendVolunteerRejectionEmail({
	toEmail,
	fullName,
	volunteerId
}) {
	const from = process.env.MAIL_FROM || process.env.SMTP_USER;
	const subject = "Update on Your Volunteer Application";

	const html = `
        <div style="font-family: Arial, sans-serif; padding: 20px; line-height: 1.6;">
            <h2>Hello ${fullName},</h2>

            <p>
                We regret to inform you that your volunteer application has been 
                <strong style="color:red;">REJECTED</strong>.
            </p>

            <p>
                We truly appreciate your interest in Orbosis Foundation.
                Please feel free to apply again in the future.
            </p>

            <p>
                <strong>Application Reference ID:</strong> ${volunteerId}
            </p>

            <br>
            <p>Warm regards,<br>
            <strong>Orbosis Foundation Team</strong></p>
        </div>
    `;

	await transporter.sendMail({
		from,
		to: toEmail,
		subject,
		html,
	});
}


export async function sendCertificateEmail({ toEmail, recipientName, certificateType, issueDate, pdfBuffer }) {
  const from = process.env.MAIL_FROM || process.env.SMTP_USER;

  // ⭐ SAFE TO EMAIL FIX
  const to = toEmail && toEmail.trim() !== "" 
    ? toEmail 
    : process.env.SMTP_USER;

  const subject = "Your Certificate from Orbosis Foundation";

  const html = `
    <div style="font-family: Arial; line-height: 1.6;">
      <h2>Dear ${recipientName},</h2>
      <p>Congratulations! Your certificate has been generated successfully.</p>
      <p>Please find the attached PDF certificate.</p>
      <br>
      <p>— Orbosis Foundation</p>
    </div>
  `;

  return transporter.sendMail({
    from,
    to,   // ⭐ FIXED — ALWAYS A VALID EMAIL
    subject,
    html,
    attachments: [
      {
        filename: `${recipientName}_certificate.pdf`,
        content: pdfBuffer,
        contentType: "application/pdf",
      }
    ]
  });
}


export const sendSignupOtpEmail = async ({ toEmail, fullName, otp }) => {
  await transporter.sendMail({
    to: toEmail,
    subject: "Verify your email - Orbosis Foundation",
    html: `
      <p>Hello ${fullName},</p>
      <p>Your email verification OTP is:</p>
      <h2>${otp}</h2>
      <p>This OTP is valid for 10 minutes.</p>
    `,
  });
};