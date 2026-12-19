import User from '../models/user.model.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken'; // Import the jsonwebtoken library
import cloudinary from "../lib/cloudinary.js";
import { serializePublicProfile } from "../lib/publicProfile.js";

export const getSuggestedConnections = async (req, res) => {
  try {
    const currentUser = await User.findById(req.user._id).select("connections");
    const suggestedUser = await User.find({
      _id: {
        $ne: req.user._id,
        $nin: currentUser.connections,
      },
    })
    .select("fullName userName profilePicture headline")
    .limit(3);

    res.json(suggestedUser);
  } catch (error) {
    console.error("Error in getSuggestedConnections controller:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  } catch (error) {
    console.error("Error in getCurrentUser controller:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const signup = async (req, res) => {
  try {
    const { fullName, dob, email, password, userName } = req.body;

    // Validate required fields
    if (!fullName || !email || !password || !userName || !dob) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // Validate dob
    const dobDate = new Date(dob);
    if (isNaN(dobDate.getTime())) {
      return res.status(400).json({ error: "Invalid date of birth" });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const baseUserName = String(userName).trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

    const existingEmail = await User.findOne({ email: normalizedEmail });
    if (existingEmail) {
      return res.status(409).json({ error: "An account already exists with this email" });
    }

    let uniqueUserName = baseUserName;
    let suffix = 1;
    while (await User.exists({ userName: uniqueUserName })) {
      uniqueUserName = `${baseUserName}-${suffix++}`;
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create the user
    const createdUser = new User({
      fullName,
      dob: dobDate,
      email: normalizedEmail,
      password: hashedPassword,
      userName: uniqueUserName,
    });
    await createdUser.save();

    // Generate a JWT token
    const token = jwt.sign({ id: createdUser._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

    // Return success response with token and user data
    res.status(201).json({
      message: "User created successfully",
      token,
      user: {
        _id: createdUser._id,
        fullName: createdUser.fullName,
        email: createdUser.email,
        dob: createdUser.dob,
        userName: createdUser.userName,
      },
    });
  } catch (error) {
    console.error("Error in signup:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = await User.findOne({ email: String(email).trim().toLowerCase() }).exec();
    if (!user) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

    // Return success response with token and user data
    res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        dob: user.dob,
        userName: user.userName,
        profilePicture: user.profilePicture,
      },
    });
  } catch (error) {
    console.error('Error in login:', error); // Log the error
    res.status(500).json({ error: 'Internal server error', details: error.message }); // Include error details in response
  }
};

export const getPublicProfile = async (req, res) => {
  try {
    const user = await User.findOne({ userName: req.params.username });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    if (/^qa-student-\d+$/.test(user.userName) && !req.user) {
      return res.status(404).json({ message: "User not found" });
    }
    const profile = serializePublicProfile(user, { isAuthenticated: Boolean(req.user) });
    res.json(profile);
  } catch (error) {
    console.error("Error in PublicProfile controller:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getQaStudentDirectory = async (req, res) => {
  if (process.env.NODE_ENV !== 'qa') {
    return res.status(404).json({ message: 'Not found' });
  }

  try {
    const students = await User.find({
      role: 'student',
      userName: /^qa-student-\d+$/,
    })
      .select('fullName userName profilePicture headline location skills connections')
      .sort({ userName: 1 })
      .limit(60)
      .lean();

    res.json(students.map((student) => serializePublicProfile(student)));
  } catch (error) {
    console.error('Error loading QA student directory:', error);
    res.status(500).json({ message: 'Could not load QA student directory' });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const allowedFields = [
      "fullName",
      "headline",
      "about",
      "location",
      "profilePicture",
      "bannerImg",
      "skills",
      "experience",
      "education",
      "skillProfiles",
      "interests",
      "careerPreferences",
      "githubUsername",
      "consent",
    ];
    const updatedData = {};
    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updatedData[field] = req.body[field];
      }
    }
    if (typeof req.body.profilePicture === "string" && req.body.profilePicture.startsWith("data:image/")) {
      const result = await cloudinary.uploader.upload(req.body.profilePicture);
      updatedData.profilePicture = result.secure_url;
    }
    if (typeof req.body.bannerImg === "string" && req.body.bannerImg.startsWith("data:image/")) {
      const result = await cloudinary.uploader.upload(req.body.bannerImg);
      updatedData.bannerImg = result.secure_url;
    }

    const user = await User.findByIdAndUpdate(req.user._id, { $set: updatedData }, { new: true }).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user); // Added response for updated profile
  } catch (error) {
    console.error("Error in updatedProfile controller:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getMessagesUsers = async (req, res) => {
  try {
    const connectionIds = req.user.connections || [];
    const users = await User.find({ _id: { $in: connectionIds } })
      .select("fullName userName profilePicture headline");

    res.json(users);
  } catch (error) {
    console.error("Error in getMessagesUsers controller:", error);
    res.status(500).json({ message: "Server error" });
  }
};
