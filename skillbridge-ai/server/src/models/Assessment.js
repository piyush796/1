import mongoose from 'mongoose';

const AssessmentSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    input: { type: Object, required: true },
    analysis: { type: Object, required: true },
    recommendations: { type: Object, required: true },
    jobs: { type: Object, required: true }
  },
  { timestamps: true }
);

export default mongoose.model('Assessment', AssessmentSchema);
