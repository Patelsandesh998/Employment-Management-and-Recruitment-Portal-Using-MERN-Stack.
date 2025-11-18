import jwt from 'jsonwebtoken';
import Company from '../models/Company.js';

export const protectCompany = async (req, resp, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return resp.json({ success: false, message: "No authorized Login Again" });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const company = await Company.findById(decoded.id).select("-password");

    if (!company) {
      return resp.json({ success: false, message: "Company not found" });
    }

    req.company = company;

    next();
  } catch (error) {
    console.error("Auth error:", error);
    return resp.json({ success: false, message: "Not authorized" });
  }
};
