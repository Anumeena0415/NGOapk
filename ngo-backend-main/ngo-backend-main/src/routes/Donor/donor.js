// // import express from "express";
// // import { requireAuth } from "../../middleware/auth.js";
// // import DonationReg from "../../model/donor_reg/donor_reg.js";
// // import { upload } from "../../utils/multer.js";

// // const donorRouter = express.Router();

// // donorRouter.post(
// //   "/regesterDonor",
// //   upload.single("uploadPaymentProof"),
// //   async (req, res) => {
// //     try {
// //       console.log("BODY:", req.body);
// //       console.log("FILE:", req.file);

// //       const newData = {
// //         name: req.body.fullName,
// //         organisationName: req.body.organisationName,
// //         contactNumber: req.body.contactNumber,
// //         address: req.body.address,
// //         email: req.body.email,
// //         panNumber: req.body.panNumber,
// //         gstNumber: req.body.gstNumber,
// //         donationAmount: req.body.donationAmount,
// //          fundraisingId: req.body.fundraisingId,   // ⭐ MUST ADD
// //         consentForUpdate: req.body.consentForUpdate,
// //         uploadPaymentProof: req.file ? req.file.path : "",
// //       };

// //       const data = await DonationReg.create(newData);

// //       return res.json({
// //         success: true,
// //         message: "Donation recorded successfully",
// //         data: data,
// //       });
// //     } catch (error) {
// //       console.error("Error:", error);
// //       return res.status(500).json({
// //         success: false,
// //         message: "Something went wrong",
// //         error: error.message,
// //       });
// //     }
// //   }
// // );

// // // Donor profile
// // donorRouter.get("/profile", (req, res) => {
// //   res.json({ message: "Donor profile endpoint" });
// // });

// // // Update donor profile
// // donorRouter.put("/profile", requireAuth, (req, res) => {
// //   res.json({ message: "Update donor profile endpoint" });
// // });

// // // Donor's donations
// // donorRouter.get("/donations", requireAuth, (req, res) => {
// //   res.json({ message: "Donor donations endpoint" });
// // });

// // // Donor dashboard
// // donorRouter.get("/dashboard", (req, res) => {
// //   res.json({ message: "Donor dashboard endpoint" });
// // });

// // export default donorRouter;
// import express from "express";
// import { requireAuth } from "../../middleware/auth.js";
// import DonationReg from "../../model/donor_reg/donor_reg.js";
// import { upload } from "../../utils/multer.js";

// const donorRouter = express.Router();

// // ==================== REGISTER DONOR ====================
// donorRouter.post(
//   "/regesterDonor",
//   upload.single("uploadPaymentProof"),
//   async (req, res) => {
//     try {
//       console.log("BODY:", req.body);
//       console.log("FILE:", req.file);

//       // ---------------- SAFE FUND ID CHECK ----------------
//       const safeFundId =
//         req.body.fundraisingId && req.body.fundraisingId !== ""
//           ? req.body.fundraisingId
//           : null;

//       // ---------------- SAVE DONOR ----------------
//       const newData = {
//           userId: req.user._id,          // 🔥 MAIN LINK
//         name: req.body.fullName,
//         organisationName: req.body.organisationName,
//         contactNumber: req.body.contactNumber,
//         address: req.body.address,
//         email: req.body.email,
//         panNumber: req.body.panNumber,
//         gstNumber: req.body.gstNumber,
//         donationAmount: req.body.donationAmount,
//         fundraisingId: safeFundId, // only store valid ID
//         uploadPaymentProof: req.file ? req.file.path : "",
//       };

//       const donorEntry = await DonationReg.create(newData);

//       // ---------------- UPDATE FUNDRAISING PAYMENT ----------------
//       if (safeFundId) {
//         const Fund = await import("../../model/fundraising/fundraising.js").then(
//           (m) => m.default
//         );

//         const fundItem = await Fund.findById(safeFundId);

//         if (fundItem) {
//           const currentPayment = Number(fundItem.payment || 0);
//           const donationValue = Number(req.body.donationAmount || 0);

//           fundItem.payment = currentPayment + donationValue;
//           await fundItem.save();

//           console.log("✔ Progress Updated for:", safeFundId);
//         } else {
//           console.log("❌ Fundraising ID not found:", safeFundId);
//         }
//       } else {
//         console.log("General Donation → No fundraising update");
//       }

//       return res.json({
//         success: true,
//         message: safeFundId
//           ? "Fundraising donation recorded successfully"
//           : "General donation recorded successfully",
//         data: donorEntry,
//       });

//     } catch (error) {
//       console.error("Error:", error);
//       return res.status(500).json({
//         success: false,
//         message: "Something went wrong",
//         error: error.message,
//       });
//     }
//   }
// );

// // ==================== DONOR PROFILE ROUTES ====================

// donorRouter.get("/profile", (req, res) => {
//   res.json({ message: "Donor profile endpoint" });
// });

// donorRouter.put("/profile", requireAuth, (req, res) => {
//   res.json({ message: "Update donor profile endpoint" });
// });

// // ==================== DONATION HISTORY ====================

// donorRouter.get("/donations", requireAuth, (req, res) => {
//   res.json({ message: "Donor donations endpoint" });
// });

// // ==================== DONOR DASHBOARD ====================

// donorRouter.get("/dashboard", (req, res) => {
//   res.json({ message: "Donor dashboard endpoint" });
// });

// // ==================== EXPORT ROUTER ====================
// export default donorRouter;

import express from "express";
import { requireAuth } from "../../middleware/auth.js";
import DonationReg from "../../model/donor_reg/donor_reg.js";
import Donation from "../../model/Donation/donation.js"; // 🔥 ADD THIS
import { upload } from "../../utils/multer.js";
import { generateReceipt } from "../../controller/Donation/receiptController.js";



const donorRouter = express.Router();

// ==================== REGISTER DONOR ====================
donorRouter.post(
  "/regesterDonor",
  requireAuth,
  upload.single("uploadPaymentProof"),
  async (req, res) => {
    try {
      // ---------------- SAFE FUND ID CHECK ----------------
      const safeFundId =
        req.body.fundraisingId && req.body.fundraisingId !== ""
          ? req.body.fundraisingId
          : null;

      // ---------------- SAVE DONOR PROFILE ----------------
      const donorEntry = await DonationReg.create({
        userId: req.user._id,
        name: req.body.fullName,
        organisationName: req.body.organisationName,
        contactNumber: req.body.contactNumber,
        address: req.body.address,
        email: req.body.email,
        panNumber: req.body.panNumber,
        gstNumber: req.body.gstNumber,
        donationAmount: req.body.donationAmount,
        fundraisingId: safeFundId,
        uploadPaymentProof: req.file ? req.file.path : "",
      });

      // ---------------- UPDATE FUNDRAISING PAYMENT ----------------
      if (safeFundId) {
        const Fund = await import("../../model/fundraising/fundraising.js").then(
          (m) => m.default
        );

        const fundItem = await Fund.findById(safeFundId);
        if (fundItem) {
          fundItem.payment =
            Number(fundItem.payment || 0) +
            Number(req.body.donationAmount || 0);
          await fundItem.save();
        }
      }

      return res.json({
        success: true,
        message: "Donor registered successfully",
        data: donorEntry,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Failed to register donor",
        error: error.message,
      });
    }
  }
);
donorRouter.get(
  "/receipt/:id",
  requireAuth,
  generateReceipt
);
// ==================== DONOR PROFILE ====================
donorRouter.get("/profile", requireAuth, async (req, res) => {
  try {
    const profile = await DonationReg.findOne({
      userId: req.user._id,
    });

    return res.json({
      success: true,
      data: profile,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch donor profile",
    });
  }
});

// ==================== 🔥 DONATION HISTORY (IMPORTANT) ====================
donorRouter.get("/history", requireAuth, async (req, res) => {
  try {
    const donors = await DonationReg.find({
      userId: req.user._id
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      donations: donors
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// ==================== DONOR DASHBOARD ====================
donorRouter.get("/dashboard", requireAuth, async (req, res) => {
  try {
    const totalAmount = await Donation.aggregate([
      { $match: { userId: req.user._id } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    return res.json({
      success: true,
      totalDonation: totalAmount[0]?.total || 0,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to load dashboard",
    });
  }
});

// ==================== EXPORT ROUTER ====================
export default donorRouter;

