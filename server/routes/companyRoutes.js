import express from 'express';
import {
  ChangeJobApplicationsStatus,
  changeVisiblity,
  getCompanyData,
  getCompanyJobApplicants,
  getCompanyPostedJobs,
  LoginCompany,
  postJob,
  registerCompany
} from '../controllers/companyController.js';

import upload from '../config/multer.js';
import { protectCompany } from '../middleware/authMiddleware.js';

const router = express.Router();

// Register a company
router.post('/register', upload.single('image'), registerCompany);

// Company Login
router.post('/login', LoginCompany);

// Get company data (FIXED: GET → POST)
router.get('/company', protectCompany, getCompanyData);

// Post a job
router.post('/post-job', protectCompany, postJob);

// Get applicant data for the company
router.get('/applicants', protectCompany, getCompanyJobApplicants);

// Get company job list
router.get('/list-jobs', protectCompany, getCompanyPostedJobs);

// Change application status (FIXED: Added protectCompany)
router.post('/change-status', protectCompany, ChangeJobApplicationsStatus);

// Change application visibility
router.post('/change-visibility', protectCompany, changeVisiblity);

export default router;
