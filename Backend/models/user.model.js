import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  fullName: {  // Updated here
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  dob: {
    type: Date,
    required: true
  },
  userName: {
    type: String,
    required: true,
    unique: true
  },
  profilePicture: {
    type: String,
    default: "",
  }, 
  headline: {
    type: String,
    default: "Commune User",
  },
  location: {
    type: String,
    default: "Hosteller/DayScholar",
  },
  about: {
    type: String,
    default: "",
  },
  bannerImg: {
    type: String,
    default: "",
  },
  skills: [String],
  skillProfiles: [{
    name: String,
    proficiency: { type: Number, min: 0, max: 100, default: 30 },
    evidence: [{ type: String }],
    verified: { type: Boolean, default: false }
  }],
  interests: [String],
  careerPreferences: {
    targetRole: { type: String, default: '' },
    availability: { type: String, default: 'open' },
    collaborationStyle: { type: String, default: 'team' }
  },
  role: { type: String, enum: ['student', 'recruiter', 'institution', 'mentor', 'admin'], default: 'student' },
  organization: { type: mongoose.Schema.Types.ObjectId, ref: 'Organization', default: null },
  githubUsername: { type: String, default: '' },
  consent: { recruiterProfileSharing: { type: Boolean, default: false } },
  experience: [
    {
      title: String,
      company: String,
      startDate: Date,
      endDate: Date,
      description: String,
    }, 
  ],
  education: [
    {
      school: String,
      fieldOfStudy: String,
      startYear: Number,
      endYear: Number,
    },
  ],
  connections: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User" // Corrected syntax
  }]
}, { timestamps: true });

const User = mongoose.model("User", userSchema);
export default User;
