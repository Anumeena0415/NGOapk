// import express from "express";
// import { registerMember, getAllMembers, updateMemberStatus } from "../../controller/Member/member.js";

// const router = express.Router();

// router.post("/register", registerMember);
// router.get("/all", getAllMembers);
// router.put("/status/:id", updateMemberStatus);

// export default router;
/// ROUTES/MEMBER.JS


// import express from "express";
// import { registerMember, getAllMembers, updateMemberStatus } from "../../controller/Member/member.js";

// // const router = express.Router();

// // router.post("/register", registerMember);
// // router.get("/all", getAllMembers);
// // router.put("/status/:id", updateMemberStatus);


// // FILE: src/controller/Member/member.js

// import Member from "../../model/Member/member.js";


// import { sendEmail } from "../../utils/mail.js";

// export const registerMember = async (req, res) => {
//   try {
//     console.log('registerMember called - payload:', req.body);

//     // Minimal validation
//     const { fullName, email } = req.body;
//     if (!fullName || !email) {
//       return res.status(400).json({ success: false, message: 'fullName and email are required' });
//     }

//     // Generate memberId if your schema requires it
//     const memberId = req.body.memberId || `MEM${String(Date.now()).slice(-6)}`;

//     const memberDoc = new Member({
//       ...req.body,
//       memberId
//     });

//     const saved = await memberDoc.save();
//     console.log('Member saved:', saved._id);

//     // send mail — log success/failure
//     try {
//       await sendEmail(
//         saved.email,
//         "Membership Application Received",
//         `Thank you ${saved.fullName} for your membership application. Your ID: ${saved.memberId}`
//       );
//       console.log('RegisterMember: mail sent to', saved.email);
//     } catch (emailError) {
//       console.error('RegisterMember: mail sending failed:', emailError);
//       // do NOT fail the whole request; report partial success
//       return res.status(201).json({
//         success: true,
//         member: saved,
//         message: 'Member created but email failed',
//         emailError: String(emailError)
//       });
//     }

//     return res.status(201).json({ success: true, member: saved, message: 'Member created and email sent' });
//   } catch (error) {
//     console.error('registerMember ERROR:', error);
//     return res.status(500).json({ success: false, message: 'Server error', detail: error.message });
//   }
// };



// export default router;

// FILE: src/routes/Member/member.js
import express from "express";
import { registerMember, approveMember, getAllMembers, updateMemberStatus } from "../../controller/Member/member.js";
import { requireAuth, requireAdmin, requireAdminOrVolunteer } from "../../middleware/auth.js";

const router = express.Router();

// Public member registration endpoint (used by admin UI in this project)
router.post("/register", registerMember);
// member/register

// To approve members
router.post("/approve", approveMember);
router.get("/all", getAllMembers);
router.put("/status/:id", updateMemberStatus);

// Get all members (protected if you want — currently public in original)
router.get("/all", requireAuth, getAllMembers);

// Update member status (admin/volunteer)
router.put("/status/:id", requireAuth, requireAdminOrVolunteer, updateMemberStatus);

export default router;