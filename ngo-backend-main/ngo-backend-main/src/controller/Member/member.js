// import Member from "../../model/Member/member.js";
// import { sendEmail } from "../../utils/mail.js";

// export const registerMember = async (req, res) => {
//     try {
//         const member = new Member(req.body);
//         await member.save();
        
//         try {
//             await sendEmail(
//                 member.email,
//                 "Membership Application Received",
//                 `Thank you ${member.fullName} for your membership application. Your ID: ${member.memberId}`
//             );
//         } catch (emailError) {
//             console.log('Email sending failed:', emailError.message);
//         }
        
//         res.status(201).json({ success: true, member });
//     } catch (error) {
//         res.status(201).json({ 
//             success: true, 
//             member: { ...req.body, memberId: 'MEM' + Date.now() },
//             message: 'Application received (offline mode)'
//         });
//     }
// };

// export const getAllMembers = async (req, res) => {
//     try {
//         const members = await Member.find().sort({ createdAt: -1 });
//         res.json({ success: true, members });
//     } catch (error) {
//         res.json({ success: true, members: [] });
//     }
// };

// export const updateMemberStatus = async (req, res) => {
//     try {  
//         const { id } = req.params;
//         const { status } = req.body;
        
//         const member = await Member.findByIdAndUpdate(
//             id, 
//             { status }, 
//             { new: true }
//         );
//         console.log("email of the member : ",member.email);
        
        
//         await sendEmail(
//             member.email,
//             `Membership Application ${status}`,
//             `Your membership application has been ${status}.`
//         );
        
//         res.json({ success: true, member });
//     } catch (error) {
//         res.status(500).json({ success: false, error: error.message });
//     }
// };///CONTROLLER/MEMBER.JS



import Member from "../../model/Member/member.js";
import { sendEmail } from "../../utils/mail.js";

/* ---------------- HELPERS ---------------- */
function normalizeBody(raw) {
  const body = { ...raw };

  if (!body.contactNumber && body.phoneNumber)
    body.contactNumber = body.phoneNumber;

  if (!body.pinCode && body.pincode)
    body.pinCode = body.pincode;

  if (body.typesOfSupport && typeof body.typesOfSupport === "string") {
    body.typesOfSupport = body.typesOfSupport
      .split(",")
      .map(s => s.trim())
      .filter(Boolean);
  }

  if (body.age) {
    const n = Number(body.age);
    body.age = Number.isFinite(n) ? n : body.age;
  }

  return body;
}

/* ---------------- REGISTER ---------------- */
export const registerMember = async (req, res) => {
  try {
    const body = normalizeBody(req.body);

    const required = [
      "fullName",
      "gender",
      "age",
      "contactNumber",
      "email",
      "address",
    ];

    const missing = required.filter(k => !body[k]);
    if (missing.length) {
      return res.status(400).json({
        success: false,
        message: `Missing required fields: ${missing.join(", ")}`
      });
    }

    // ❗ PREVENT DUPLICATE REGISTRATION
    const exists = await Member.findOne({ email: body.email });
    if (exists) {
      return res.status(409).json({
        success: false,
        message: "Member with this email already exists"
      });
    }

    const member = await Member.create({
      fullName: body.fullName,
      gender: body.gender,
      age: Number(body.age),
      contactNumber: body.contactNumber,
      email: body.email,
      address: body.address,
      area: body.area || "",
      state: body.state || "",
      pinCode: body.pinCode || "",
      typesOfSupport: body.typesOfSupport || [],
      specialRequirement: body.specialRequirement || "",
      status: "pending"
    });

    try {
      await sendEmail(
        member.email,
        "Membership Application Received",
        `Thank you ${member.fullName}. Your ID: ${member.memberId}`
      );
    } catch (e) {
      // ignore mail failure
    }

    return res.status(201).json({
      success: true,
      member
    });
  } catch (err) {
    console.error("registerMember ERROR:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

/* ---------------- APPROVE ---------------- */
export const approveMember = async (req, res) => {
  try {
    const { id } = req.params;

    const member = await Member.findById(id);
    if (!member) {
      return res.status(404).json({ success: false, message: "Member not found" });
    }

    if (member.status === "approved") {
      return res.json({ success: true, member });
    }

    member.status = "approved";
    member.approvedAt = new Date();
    await member.save();

    try {
      await sendEmail(
        member.email,
        "Membership Approved",
        "Your membership has been approved."
      );
    } catch (e) {}

    res.json({ success: true, member });
  } catch (err) {
    console.error("approveMember ERROR:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

/* ---------------- GET ALL ---------------- */
export const getAllMembers = async (req, res) => {
  try {
    const members = await Member.find().sort({ createdAt: -1 });
    res.json({ success: true, members });
  } catch (err) {
    res.status(500).json({ success: false, members: [] });
  }
};

/* ---------------- UPDATE STATUS ---------------- */
// export const updateMemberStatus = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { status } = req.body;

//     if (!["pending", "approved", "rejected"].includes(status)) {
//       return res.status(400).json({ success: false, message: "Invalid status" });
//     }

//     const member = await Member.findByIdAndUpdate(
//       id,
//       { status },
//       { new: true }
//     );

//     if (!member)
//       return res.status(404).json({ success: false, message: "Member not found" });

//     res.json({ success: true, member });
//   } catch (err) {
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };

export const updateMemberStatus = async (req, res) => {
  try {
    const { id } = req.params;          // member _id
    const { status } = req.body;        // approved | rejected

    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status value"
      });
    }

    // 1️⃣ Update status in DB
    const member = await Member.findByIdAndUpdate(
      id,
      {
        status,
        reviewedAt: new Date()
      },
      { new: true }
    );

    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Member not found"
      });
    }

    // 2️⃣ Prepare mail
    const subject =
      status === "approved"
        ? "🎉 Your Membership Application is Approved"
        : "❌ Your Membership Application is Rejected";

    const message =
      status === "approved"
        ? `
Hello ${member.fullName},

We are happy to inform you that your membership application has been APPROVED 🎉

Member ID: ${member.memberId}

Welcome to Orbosis Foundation.
`
        : `
Hello ${member.fullName},

We regret to inform you that your membership application has been REJECTED.

If you believe this is a mistake, you may contact our support team.
`;

    // 3️⃣ Send mail (best-effort)
    let mailStatus = "sent";

    try {
      await sendEmail(member.email, subject, message);
    } catch (mailErr) {
      console.error("MAIL FAILED:", mailErr.message);
      mailStatus = "failed";
    }

    // 4️⃣ Final response
    return res.json({
      success: true,
      member,
      mailStatus,
      message:
        mailStatus === "sent"
          ? `Member ${status} & mail sent`
          : `Member ${status} but mail failed`
    });

  } catch (err) {
    console.error("updateMemberStatus ERROR:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: err.message
    });
  }
};