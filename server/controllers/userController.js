import User from "../models/User.js";

// Get user data
export const getUserData = async (req, resp) => {
  const userId = req.auth.userId;

  try {
    const user = await User.findById(userId);

    if (!user) {
      return resp.json({ success: false, message: "User Not Found" });
    }

    resp.json({ success: true, user });

  } catch (error) {
    resp.json({ success: false, message: error.message });
  }
};

// Apply for a job
export const applyForJob = async (req, resp) => {
  // your logic will go here later
};

// Get user apply applications
export const getUserJobApplications = async (req, resp) => {
  // your logic will go here later
};

// Update user profile
export const updateUserResume = async (req, resp) => {
  // your logic will go here later
};
