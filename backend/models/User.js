import mongoose from "mongoose";

//The Below is the Schema for the Availability Slot
const availabilitySlotSchema = new mongoose.Schema(
  {
    dayOfWeek: { type: number, min: 0, max: 6, required: true },
    enabled: { type: Boolean, default: true },
    startTime: { type: String, default: "09:00" },
    endTime: { type: String, default: "17:00" },
  },
  {
    _id: false,
  },
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true },
    role: { type: String, enum: ["provider", "admin"], default: "provider" },
    businessName: { type: String, default: "", trim: true },
    businessDescription: { type: String, default: "", trim: true },
    slug: {
      type: String,
      unique: true,
      sparse: true,
      lowercase: true,
      trim: true,
    },
    timezone: { type: String, default: "Asia/Kolkata" },
    brandTheme: { type: String, default: "indigo" },
    brandAccent: { type: String, default: "#4f46e5" },
    availability: {
      type: [availabilitySlotSchema],
      default: [
        { dayOfWeek: 1, enabled: true, startTime: "09:00", endTime: "17:00" },
        { dayOfWeek: 2, enabled: true, startTime: "09:00", endTime: "17:00" },
        { dayOfWeek: 3, enabled: true, startTime: "09:00", endTime: "17:00" },
        { dayOfWeek: 4, enabled: true, startTime: "09:00", endTime: "17:00" },
        { dayOfWeek: 5, enabled: true, startTime: "09:00", endTime: "17:00" },
      ],
    },
    payoutDetails: {
      accountHolderName: { type: String, default: "" },
      bankName: { type: String, default: "" },
      accountLast4: { type: String, default: "" },
      ifsc: { type: String, default: "" },
      upiId: { type: String, default: "" },
      isComplete: { type: Boolean, default: false },
      updatedAt: { type: Date },
    },
    googleRefreshToken: { type: String, default: "" },
    googleCalendarEmail: { type: String, default: "" },
  },
  { timestamps: true },
);

export default mongoose.model("User", userSchema);