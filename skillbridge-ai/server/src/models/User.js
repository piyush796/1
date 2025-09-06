import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    name: { type: String },
    interests: { type: [String], default: [] },
    skills: { type: [String], default: [] },
    enriched: { type: Object }
  },
  { timestamps: true }
);

export default mongoose.model('User', UserSchema);
