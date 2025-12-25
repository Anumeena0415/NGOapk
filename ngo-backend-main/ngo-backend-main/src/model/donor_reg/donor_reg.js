// import mongoose from "mongoose";

// const DonorSchema = new mongoose.Schema({
//    userId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "User",
//     required: true
//   }, 
//   name: { type: String },
//     organisationName: { type: String, },
//     contactNumber : { type: String,  },
//     address: { type: String, },
//     email: { type: String },
//     panNumber: { type: String },
//     gstNumber: { type: String },
//     modeofDonation: { type: String },
//    donationAmount: { type: Number, default: 0 },
//     donationFrequency: { type: String },
//     consentForUpdate:{type:String},
//     uploadPaymentProof : { type: String },
//   fundraisingId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "Fundraising",
//     required: false
// }
// }
// {
//     timestamps: true   // 🔥🔥 यही missing था
//   }
// );

// // DonorSchema.pre('save', async function(next) {
// //     if (!this.beneficiaryId) {
// //         const count = await mongoose.model('Beneficiary').countDocuments();
// //         this.beneficiaryId = `BEN${String(count + 1).padStart(4, '0')}`;
// //     }
// //     next();
// // });
// const DonationReg = mongoose.model("Donor", DonorSchema);

// export default DonationReg;
import mongoose from "mongoose";

const DonorSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: { type: String },
    organisationName: { type: String },
    contactNumber: { type: String },
    address: { type: String },
    email: { type: String },
    panNumber: { type: String },
    gstNumber: { type: String },
    modeofDonation: { type: String },
    donationAmount: { type: Number, default: 0 },
    donationFrequency: { type: String },
    consentForUpdate: { type: String },
    uploadPaymentProof: { type: String },
    fundraisingId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Fundraising",
      required: false,
    },
  },
  {
    timestamps: true, // ✅ yahin hona chahiye
  }
);

const DonationReg = mongoose.model("Donor", DonorSchema);
export default DonationReg;
