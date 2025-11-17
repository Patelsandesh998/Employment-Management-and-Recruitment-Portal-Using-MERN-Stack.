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

  // 🧑‍💻 PROGRAMMING
  {
    _id: 1,
    company: "Microsoft",
    logo: microsoft_logo,
    title: "Full Stack Developer",
    category: "Programming",
    location: "Bangalore",
    level: "Mid Level",
    applicants: 20,
    date: Date.now(),
    description: `Develop scalable web apps using React, Node.js, and Azure services.
Build modular UI components and reusable frontend utilities.
Develop secure REST APIs with authentication & authorization.
Work with SQL/NoSQL databases like PostgreSQL or MongoDB.
Optimize performance, handle caching, and improve load times.
Collaborate with designers, QAs, and DevOps in agile sprints.
Write clean, testable code and follow best practices.
Troubleshoot production issues and maintain system stability.`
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
    date: Date.now(),
    description: `Develop backend services using Node.js, Express, and AWS Lambda.
Design microservices architecture with API gateway integration.
Work with databases like DynamoDB, MySQL, and Redis for caching.
Implement CI/CD workflows, logging, and monitoring tools.
Ensure API security using JWT, OAuth2, and rate limiting.
Collaborate with product owners to translate ideas into solutions.
Write unit & integration tests for reliability.
Debug, optimize, and maintain scalable backend systems.`
  },

  // 📊 DATA SCIENCE
  {
    _id: 3,
    company: "Google",
    logo: company_icon,
    title: "Data Scientist",
    category: "Data Science",
    location: "San Francisco",
    level: "Senior Level",
    applicants: 18,
    date: Date.now(),
    description: `Analyze large datasets using Python, Pandas, and SQL.
Build ML models using TensorFlow, Scikit-Learn, and PyTorch.
Perform feature engineering and implement automation pipelines.
Deploy ML models on cloud platforms like Google Vertex AI.
Build dashboards & reports using Tableau/Looker.
Collaborate with engineering teams for data infrastructure.
Optimize model accuracy through monitoring and retraining.
Present insights to leadership for business improvement.`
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
    date: Date.now(),
    description: `Perform data analysis, preprocessing & feature extraction.
Build predictive and classification models for user behavior.
Conduct A/B testing and experiment analysis.
Create ML pipelines with automation tools.
Work with SQL, Python, and cloud ML platforms.
Collaborate with product teams to improve recommendation systems.
Prepare visualizations to explain complex insights.
Maintain documentation and ensure reproducibility.`
  },

  // 🎨 DESIGNING
  {
    _id: 5,
    company: "Adobe",
    logo: adobe_logo,
    title: "UI/UX Designer",
    category: "Designing",
    location: "Dubai",
    level: "Junior Level",
    applicants: 25,
    date: Date.now(),
    description: `Design user-friendly interfaces using Figma and Adobe XD.
Create wireframes, mockups, and interactive prototypes.
Conduct UX research, personas, and usability testing.
Ensure accessibility (WCAG) compliance and responsive layouts.
Work with developers for design implementation.
Prepare design guidelines and style libraries.
Improve workflows and optimize user journeys.
Stay updated with modern UI/UX trends.`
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
    date: Date.now(),
    description: `Create branding materials, posters, banners & visuals.
Work with Adobe Photoshop, Illustrator, and After Effects.
Collaborate with marketing teams for campaign creatives.
Develop typography, color schemes, and design elements.
Edit videos, animations, and promotional graphics.
Maintain brand guidelines and ensure visual consistency.
Prepare high-quality print-ready designs.
Deliver creative ideas within tight deadlines.`
  },

  // 🌐 NETWORKING
  {
    _id: 7,
    company: "Cisco",
    logo: company_icon,
    title: "Network Engineer",
    category: "Networking",
    location: "Chennai",
    level: "Mid Level",
    applicants: 10,
    date: Date.now(),
    description: `Configure routers, switches, and firewalls.
Monitor network performance & troubleshoot connectivity issues.
Manage VLANs, VPNs, DNS, DHCP & load balancers.
Work with Cisco IOS, Fortinet, Palo Alto systems.
Implement network security best practices.
Prepare network topology diagrams & documentation.
Support data centers and cloud network infrastructure.
Ensure uptime, failover, and redundancy.`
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
    date: Date.now(),
    description: `Maintain LAN/WAN infrastructure across offices.
Perform routine system checks and server monitoring.
Configure firewalls, access points, and security policies.
Troubleshoot network slowdowns and outages.
Assist with cloud networking and VPN setups.
Manage asset inventory and network logs.
Collaborate with IT teams for upgrades.
Ensure compliance with IT security standards.`
  },

  // 👔 MANAGEMENT
  {
    _id: 9,
    company: "Walmart",
    logo: walmart_logo,
    title: "Product Manager",
    category: "Management",
    location: "Dubai",
    level: "Manager",
    applicants: 12,
    date: Date.now(),
    description: `Define product vision and roadmap for tech solutions.
Work closely with designers and engineers in agile teams.
Gather requirements and convert them into user stories.
Analyze competitor products and market trends.
Collaborate with stakeholders and business teams.
Prioritize features and manage sprint planning.
Track KPIs and performance metrics.
Ensure timely and successful product delivery.`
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
    date: Date.now(),
    description: `Coordinate project schedules, meetings, and reports.
Assist project managers with timeline tracking.
Monitor deliverables, risks, and dependencies.
Communicate with clients and internal teams.
Prepare documentation, status updates & presentations.
Ensure deadlines are met across departments.
Maintain project tools like JIRA or Trello.
Support cross-functional collaboration.`
  },

  // 📈 MARKETING
  {
    _id: 11,
    company: "Google",
    logo: company_icon,
    title: "Marketing Manager",
    category: "Marketing",
    location: "London",
    level: "Manager",
    applicants: 15,
    date: Date.now(),
    description: `Plan and execute global digital marketing campaigns.
Conduct market research and audience segmentation.
Optimize ads on Google, Meta, and LinkedIn platforms.
Collaborate with content & creative teams.
Analyze performance metrics and reporting dashboards.
Manage budgets, timelines, and campaign goals.
Develop brand positioning and communication strategies.
Drive lead generation and user engagement.`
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
    date: Date.now(),
    description: `Create content plans for digital and offline channels.
Write blogs, landing pages, and social media posts.
Optimize content for SEO and keyword ranking.
Conduct competitor content analysis.
Collaborate with designers for visuals and creatives.
Use tools like SEMrush, Ahrefs & Google Analytics.
Manage content calendars and campaigns.
Ensure brand tone & messaging consistency.`
  },

  // 🔒 CYBERSECURITY
  {
    _id: 13,
    company: "Cognizant",
    logo: cognizant_logo,
    title: "Cybersecurity Analyst",
    category: "Cybersecurity",
    location: "Mumbai",
    level: "Mid Level",
    applicants: 9,
    date: Date.now(),
    description: `Monitor systems for threats and suspicious activities.
Perform vulnerability assessments and penetration testing.
Configure IDS/IPS and SIEM tools like Splunk.
Develop incident response protocols and security policies.
Handle phishing analysis and malware investigations.
Work with firewalls, endpoint security & encryption tools.
Generate security reports and compliance documents.
Collaborate with IT teams to patch vulnerabilities.`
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
    date: Date.now(),
    description: `Design enterprise-grade security architecture.
Manage firewalls, VPNs, identity & access control.
Implement cloud security best practices on AWS/Azure.
Perform threat modeling and risk assessments.
Build automation scripts for security monitoring.
Collaborate with DevOps to secure CI/CD pipelines.
Investigate security incidents & breaches.
Ensure compliance with ISO, NIST, and SOC standards.`
  },

  // 🤖 AI & MACHINE LEARNING
  {
    _id: 15,
    company: "Microsoft",
    logo: microsoft_logo,
    title: "AI Research Engineer",
    category: "AI & Machine Learning",
    location: "Hyderabad",
    level: "Senior Level",
    applicants: 5,
    date: Date.now(),
    description: `Research and develop cutting-edge AI models.
Work on NLP, vision, and deep learning architectures.
Train large models using TensorFlow/PyTorch.
Optimize neural networks for performance & accuracy.
Deploy AI models on Azure ML infrastructure.
Collaborate with product teams for integration.
Publish research papers & contribute to innovation.
Experiment with LLMs, transformers, and generative AI.`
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
    date: Date.now(),
    description: `Build ML pipelines and real-world model deployments.
Work with AWS SageMaker for model training & hosting.
Perform hyperparameter tuning & feature optimization.
Collaborate with data engineers for ETL pipelines.
Integrate ML models into production applications.
Monitor drift, retrain models & automate workflows.
Use Python, Pandas, NumPy & Scikit-learn daily.
Document processes & mentor junior ML engineers.`
  },

  // ☁️ CLOUD COMPUTING
  {
    _id: 17,
    company: "Samsung",
    logo: samsung_logo,
    title: "Cloud Architect",
    category: "Cloud Computing",
    location: "Mumbai",
    level: "Senior Level",
    applicants: 6,
    date: Date.now(),
    description: `Plan and design scalable cloud architectures.
Migrate on-prem systems to AWS/Azure/GCP.
Implement IAM, networking, and cloud security.
Optimize cost, performance, and infrastructure usage.
Use Terraform/CloudFormation for IaC automation.
Collaborate with DevOps for CI/CD and containerization.
Monitor cloud workloads using CloudWatch and Grafana.
Ensure high availability and disaster recovery.`,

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
    date: Date.now(),
    description: `Manage cloud resources, VMs, and containers.
Automate workflows with Terraform and Ansible.
Monitor cloud performance and manage alerts.
Handle S3 storage, EC2, Kubernetes & networking.
Deploy apps using CI/CD pipelines.
Ensure infrastructure security and backups.
Collaborate with developers for cloud integration.
Prepare documentation and SOPs.`
  },

  // ⛓️ BLOCKCHAIN
  {
    _id: 19,
    company: "HPE",
    logo: hpe_logo,
    title: "Blockchain Developer",
    category: "Blockchain",
    location: "Dubai",
    level: "Senior Level",
    applicants: 4,
    date: Date.now(),
    description: `Develop smart contracts using Solidity & Rust.
Build decentralized apps (dApps) for Ethereum/Polygon.
Work with Web3.js, Ethers.js & blockchain APIs.
Optimize contracts for security and low gas usage.
Conduct audits and testing on smart contracts.
Collaborate with backend teams for on-chain integration.
Explore DeFi, NFTs, and layer-2 scaling solutions.
Maintain documentation and upgrade blockchain modules.`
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
    date: Date.now(),
    description: `Integrate blockchain systems with web and cloud apps.
Work on smart contract deployment and automation.
Use Web3.js/Ethers for blockchain communication.
Build modern UIs for decentralized applications.
Implement wallet authentication & transaction flows.
Research DeFi, DAO, NFT & Web3 architecture.
Collaborate with cross-functional engineering teams.
Ensure security, testing & documentation quality.`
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
