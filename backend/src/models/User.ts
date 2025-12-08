import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  koompiUserId: string;
  username: string;
  email?: string;
  name: string;
  profile?: string;
  telegramId?: number;
  walletAddress?: string;
  isEnrolled: boolean;
  enrolledAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema(
  {
    koompiUserId: { type: String, required: true, unique: true },
    username: { type: String, required: true },
    email: { type: String },
    name: { type: String },
    profile: { type: String },
    telegramId: { type: Number },
    walletAddress: { type: String },
    isEnrolled: { type: Boolean, default: false },
    enrolledAt: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model<IUser>("User", UserSchema);
