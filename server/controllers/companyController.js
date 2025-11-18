import Company from '../models/Company.js';
import bcrypt from 'bcrypt';
import { v2 as cloudinary } from 'cloudinary';
import generateToken from '../utils/generateToken.js';
import Job from '../models/Job.js';

// ---------------------------
// Register Company
// ---------------------------
export const registerCompany = async (req, resp) => {
  const { name, email, password } = req.body;
  const imageFile = req.file;

  if (!name || !email || !password || !imageFile) {
    return resp.json({ success: false, message: "Missing details" });
  }

  try {
    const companyExists = await Company.findOne({ email });

    if (companyExists) {
      return resp.json({ success: false, message: "Company already registered" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);

    const imageUpload = await cloudinary.uploader.upload(imageFile.path);

    const company = await Company.create({
      name,
      email,
      password: hashPassword,
      image: imageUpload.secure_url,
    });

    return resp.json({
      success: true,
      message: "Company Registered Successfully",
      company: {
        _id: company._id,
        name: company.name,
        email: company.email,
        image: company.image,
      },
      token: generateToken(company._id),
    });

  } catch (error) {
    console.error(error);
    return resp.json({ success: false, message: "Server Error" });
  }
};

// ---------------------------
// Login Company
// ---------------------------
export const LoginCompany = async (req, resp) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return resp.json({ success: false, message: "Missing login details" });
  }

  try {
    const company = await Company.findOne({ email });

    if (!company) {
      return resp.json({ success: false, message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, company.password);

    if (!isMatch) {
      return resp.json({ success: false, message: "Invalid email or password" });
    }

    return resp.json({
      success: true,
      message: "Login successful",
      company: {
        _id: company._id,
        name: company.name,
        email: company.email,
        image: company.image,
      },
      token: generateToken(company._id),
    });

  } catch (error) {
    console.error(error);
    return resp.json({ success: false, message: "Server Error" });
  }
};

// ---------------------------
// Get Company Data (via Token)
// ---------------------------
export const getCompanyData = async (req, resp) => {
  try {
    // ✔ company is already attached by protectCompany middleware
    const company = req.company;

    return resp.json({
      success: true,
      company: {
        _id: company._id,
        name: company.name,
        email: company.email,
        image: company.image,
      }
    });

  } catch (error) {
    console.error(error);
    return resp.json({ success: false, message: "Server Error" });
  }
};

// ---------------------------
// Post Job
// ---------------------------
export const postJob = async (req, resp) => {
  const { title, description, location, salary, level, category } = req.body;

  if (!title || !description || !location || !salary || !level || !category) {
    return resp.json({ success: false, message: "Missing job details" });
  }

  const companyId = req.company._id;

  console.log("JOB POST:", { companyId, title, description, location, salary, level, category });

  try {
    const newJob = new Job({
      title,
      description,
      location,
      salary,
      level,
      category,
      companyId,
      visible: true,
      date: Date.now(),
    });

    await newJob.save();

    return resp.json({ success: true, newJob });

  } catch (error) {
    return resp.json({ success: false, message: error.message });
  }
};

// ---------------------------
export const getCompanyJobApplicants = async (req, resp) => {
  return resp.json({ success: false, message: "Feature not implemented yet" });
};

export const getCompanyPostedJobs = async (req, resp) => {
  try{
    const companyId = req.company._id
    const jobs = await Job.find({companyId})
    // (ToDo) Adding No.of Applicant info in data
    resp.json({success:true,jobsData:jobs})
  }catch(error){
    resp.json({sucess:false, message:error.message})
  }
};

export const ChangeJobApplicationsStatus = async (req, resp) => {
  return resp.json({ success: false, message: "Feature not implemented yet" });
};

export const changeVisiblity = async (req, resp) => {
   try{
     const {id} = req.body
      const companyId = req.company._id
      const job = await Job.findById(id)
        if(companyId.toString() === job.companyId.toString()){
            job.visible = !job.visible
        }
        await job.save()
        resp.json({success:true,job})
   }catch(error){
      resp.json({success:false,message:error.message})
   }
};
