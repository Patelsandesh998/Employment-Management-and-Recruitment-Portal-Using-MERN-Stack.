// ----------------- Image Imports -----------------
import logo from "./logo.svg";
import search_icon from "./search_icon.svg";
import company_icon from "./company_icon.svg";
import microsoft_logo from "./microsoft_logo.svg";
import walmart_logo from "./walmart_logo.svg";
import accenture_logo from "./accenture_logo.png";
import profile_img from "./profile_img.png";
import app_main_img from "./app_main_img.png";
import cross_icon from "./cross_icon.svg";
import location_icon from "./location_icon.svg";
import money_icon from "./money_icon.svg";
import suitcase_icon from "./suitcase_icon.svg";
import person_icon from "./person_icon.svg";
import upload_area from "./upload_area.svg";
import resume_selected from "./resume_selected.svg";
import resume_not_selected from "./resume_not_selected.svg";
import play_store from "./play_store.svg";
import app_store from "./app_store.svg";
import back_arrow_icon from "./back_arrow_icon.svg";
import left_arrow_icon from "./left_arrow_icon.svg";
import right_arrow_icon from "./right_arrow_icon.svg";
import facebook_icon from "./facebook_icon.svg";
import instagram_icon from "./instagram_icon.svg";
import twitter_icon from "./twitter_icon.svg";
import home_icon from "./home_icon.svg";
import add_icon from "./add_icon.svg";
import profile_upload_icon from "./profile_upload_icon.svg";
import person_tick_icon from "./person_tick_icon.svg";
import resume_download_icon from "./resume_download_icon.svg";
import delete_icon from "./delete_icon.svg";
import email_icon from "./email_icon.svg";
import lock_icon from "./lock_icon.svg";
import samsung_logo from "./samsung_logo.png";
import adobe_logo from "./adobe_logo.png";
import amazon_logo from "./amazon_logo.png";
import cognizant_logo from "./cognizant_logo.png";
import hpe_logo from "./hpe_logo.png";

export const assets = {
  logo,
  search_icon,
  cross_icon,
  upload_area,
  company_icon,
  resume_not_selected,
  resume_selected,
  microsoft_logo,
  walmart_logo,
  accenture_logo,
  app_main_img,
  play_store,
  app_store,
  back_arrow_icon,
  left_arrow_icon,
  right_arrow_icon,
  location_icon,
  money_icon,
  suitcase_icon,
  person_icon,
  facebook_icon,
  instagram_icon,
  twitter_icon,
  home_icon,
  add_icon,
  person_tick_icon,
  resume_download_icon,
  profile_img,
  delete_icon,
  profile_upload_icon,
  email_icon,
  lock_icon,
  samsung_logo,
  adobe_logo,
  amazon_logo,
  cognizant_logo,
  hpe_logo,
};

// ----------------- Job Categories -----------------
export const JobCategories = [
  "Programming",
  "Data Science",
  "Designing",
  "Networking",
  "Management",
  "Marketing",
  "Cybersecurity",
  "AI & Machine Learning",
  "Cloud Computing",
  "Blockchain",
];

// ----------------- Job Locations -----------------
export const JobLocations = [
  "Bangalore",
  "Kathmandu",
  "Hyderabad",
  "Mumbai",
  "Kalaiya",
  "Chennai",
  "Birgunj",
  "London",
  "Dubai",
  "San Francisco",
];

// ----------------- Manage Jobs Data -----------------
export const manageJobsData = [
  // 🧑‍💻 Programming
  {
    _id: 1,
    company: "Microsoft",
    logo: microsoft_logo,
    title: "Full Stack Developer",
    category: "Programming",
    location: "Bangalore",
    level: "Mid Level",
    applicants: 20,
    date: 1729102298497,
    description:
      "Develop scalable web apps using React, Node.js, and Azure. Collaborate with teams to deliver high-performance solutions.",
  },
  {
    _id: 2,
    company: "Amazon",
    logo: amazon_logo,
    title: "Backend Developer",
    category: "Programming",
    location: "Hyderabad",
    level: "Mid Level",
    applicants: 14,
    date: 1729102298497,
    description:
      "Design RESTful APIs using Node.js and Express. Optimize performance and ensure secure integrations.",
  },

  // 📊 Data Science
  {
    _id: 3,
    company: "Google",
    logo: company_icon,
    title: "Data Scientist",
    category: "Data Science",
    location: "San Francisco",
    level: "Senior Level",
    applicants: 18,
    date: 1729102298497,
    description:
      "Analyze large datasets using Python, TensorFlow, and SQL. Build predictive models to support business insights.",
  },
  {
    _id: 4,
    company: "Meta",
    logo: company_icon,
    title: "Machine Learning Analyst",
    category: "Data Science",
    location: "London",
    level: "Mid Level",
    applicants: 12,
    date: 1729102298497,
    description:
      "Perform data cleaning, feature engineering, and model deployment for social media analytics.",
  },

  // 🎨 Designing
  {
    _id: 5,
    company: "Adobe",
    logo: adobe_logo,
    title: "UI/UX Designer",
    category: "Designing",
    location: "Dubai",
    level: "Junior Level",
    applicants: 25,
    date: 1729102298497,
    description:
      "Design wireframes and prototypes for enterprise applications. Collaborate with engineers for implementation.",
  },
  {
    _id: 6,
    company: "Accenture",
    logo: accenture_logo,
    title: "Graphic Designer",
    category: "Designing",
    location: "Kathmandu",
    level: "Mid Level",
    applicants: 11,
    date: 1729102298497,
    description:
      "Create brand visuals and marketing assets using Photoshop and Illustrator. Maintain visual consistency across media.",
  },

  // 🌐 Networking
  {
    _id: 7,
    company: "Cisco",
    logo: company_icon,
    title: "Network Engineer",
    category: "Networking",
    location: "Chennai",
    level: "Mid Level",
    applicants: 10,
    date: 1729102298497,
    description:
      "Install, configure, and monitor routers and switches. Ensure network security and uptime.",
  },
  {
    _id: 8,
    company: "Google",
    logo: company_icon,
    title: "Network Administrator",
    category: "Networking",
    location: "Mumbai",
    level: "Junior Level",
    applicants: 9,
    date: 1729102298497,
    description:
      "Manage internal LAN/WAN systems and perform troubleshooting to ensure stable connectivity.",
  },

  // 👔 Management
  {
    _id: 9,
    company: "Walmart",
    logo: walmart_logo,
    title: "Product Manager",
    category: "Management",
    location: "Dubai",
    level: "Manager",
    applicants: 12,
    date: 1729102298497,
    description:
      "Define and lead product roadmaps, manage teams, and oversee cross-functional collaboration.",
  },
  {
    _id: 10,
    company: "Cognizant",
    logo: cognizant_logo,
    title: "Project Coordinator",
    category: "Management",
    location: "Bangalore",
    level: "Mid Level",
    applicants: 8,
    date: 1729102298497,
    description:
      "Coordinate schedules, track deliverables, and manage communication between teams and clients.",
  },

  // 📈 Marketing
  {
    _id: 11,
    company: "Google",
    logo: company_icon,
    title: "Marketing Manager",
    category: "Marketing",
    location: "London",
    level: "Manager",
    applicants: 15,
    date: 1729102298497,
    description:
      "Develop global marketing campaigns to increase brand engagement and lead generation.",
  },
  {
    _id: 12,
    company: "Adobe",
    logo: adobe_logo,
    title: "Content Strategist",
    category: "Marketing",
    location: "Kathmandu",
    level: "Junior Level",
    applicants: 9,
    date: 1729102298497,
    description:
      "Plan and manage social content strategy for brand growth. Optimize for SEO and audience reach.",
  },

  // 🔒 Cybersecurity
  {
    _id: 13,
    company: "Cognizant",
    logo: cognizant_logo,
    title: "Cybersecurity Analyst",
    category: "Cybersecurity",
    location: "Mumbai",
    level: "Mid Level",
    applicants: 9,
    date: 1729102298497,
    description:
      "Monitor networks for security breaches and implement defensive measures for protection.",
  },
  {
    _id: 14,
    company: "Accenture",
    logo: accenture_logo,
    title: "Security Engineer",
    category: "Cybersecurity",
    location: "Bangalore",
    level: "Senior Level",
    applicants: 6,
    date: 1729102298497,
    description:
      "Design and deploy enterprise-grade security systems and perform regular audits.",
  },

  // 🤖 AI & Machine Learning
  {
    _id: 15,
    company: "Microsoft",
    logo: microsoft_logo,
    title: "AI Research Engineer",
    category: "AI & Machine Learning",
    location: "Hyderabad",
    level: "Senior Level",
    applicants: 5,
    date: 1729102298497,
    description:
      "Build advanced AI models for NLP and computer vision projects using PyTorch and Azure AI.",
  },
  {
    _id: 16,
    company: "Amazon",
    logo: amazon_logo,
    title: "Machine Learning Engineer",
    category: "AI & Machine Learning",
    location: "Bangalore",
    level: "Senior Level",
    applicants: 14,
    date: 1729102298497,
    description:
      "Develop recommendation engines and deploy ML models on AWS SageMaker for automation.",
  },

  // ☁️ Cloud Computing
  {
    _id: 17,
    company: "Samsung",
    logo: samsung_logo,
    title: "Cloud Architect",
    category: "Cloud Computing",
    location: "Mumbai",
    level: "Senior Level",
    applicants: 6,
    date: 1729102298497,
    description:
      "Design cloud-native architectures on AWS and Azure. Ensure scalability and security compliance.",
  },
  {
    _id: 18,
    company: "HPE",
    logo: hpe_logo,
    title: "Cloud Engineer",
    category: "Cloud Computing",
    location: "Chennai",
    level: "Mid Level",
    applicants: 10,
    date: 1729102298497,
    description:
      "Manage cloud resources, deploy virtual machines, and automate workflows using Terraform.",
  },

  // ⛓️ Blockchain
  {
    _id: 19,
    company: "HPE",
    logo: hpe_logo,
    title: "Blockchain Developer",
    category: "Blockchain",
    location: "Dubai",
    level: "Senior Level",
    applicants: 4,
    date: 1729102298497,
    description:
      "Develop smart contracts and decentralized applications using Solidity and Ethereum.",
  },
  {
    _id: 20,
    company: "Accenture",
    logo: accenture_logo,
    title: "Web3 Engineer",
    category: "Blockchain",
    location: "Kathmandu",
    level: "Mid Level",
    applicants: 7,
    date: 1729102298497,
    description:
      "Work on blockchain integration with existing cloud systems and NFT-based identity solutions.",
  },
];

// ----------------- Applications Data -----------------
export const viewApplicationsPageData = [
  { _id: 1, name: "Richard Sanford", jobTitle: "Full Stack Developer", location: "Bangalore", imgSrc: profile_img },
  { _id: 2, name: "Enrique Murphy", jobTitle: "Data Scientist", location: "San Francisco", imgSrc: profile_img },
  { _id: 3, name: "Alison Powell", jobTitle: "Marketing Manager", location: "London", imgSrc: profile_img },
  { _id: 4, name: "Noah Carter", jobTitle: "UI/UX Designer", location: "Dubai", imgSrc: profile_img },
  { _id: 5, name: "Emma Davis", jobTitle: "Cloud Architect", location: "Mumbai", imgSrc: profile_img },
  { _id: 6, name: "Oliver Brown", jobTitle: "Frontend Developer", location: "Kathmandu", imgSrc: profile_img },
  { _id: 7, name: "Sophia Wilson", jobTitle: "AI Engineer", location: "Hyderabad", imgSrc: profile_img },
  { _id: 8, name: "Liam Johnson", jobTitle: "Graphic Designer", location: "Birgunj", imgSrc: profile_img },
  { _id: 9, name: "Mason Clark", jobTitle: "Network Engineer", location: "Chennai", imgSrc: profile_img },
  { _id: 10, name: "Ella Anderson", jobTitle: "DevOps Engineer", location: "Kalaiya", imgSrc: profile_img },
];
