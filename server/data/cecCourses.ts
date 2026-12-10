import type { Course } from '../../shared/types.ts';
import { buildCourse } from './courseBuilder.ts';

const CEC_VIDEOS = [
  {
    title: 'CA vs CS vs CMA: Complete Commerce Career Comparison',
    channel: 'Next Toppers Commerce (External YouTube)',
    youtubeId: 'N5MS35a6q_M',
    durationLabel: '11:30',
    topicNote: 'Comparing Chartered Accountancy, Company Secretary, and Cost Management Accountancy for commerce students.',
  },
  {
    title: 'Career Guidance for B.Com & BBA Students (CA, CMA, CS, ACCA, MBA)',
    channel: 'i-Comm Classes (External YouTube)',
    youtubeId: '7VoXMyWIJqk',
    durationLabel: '13:10',
    topicNote: 'How CEC students build corporate, legal, and financial careers alongside graduation.',
  },
];

export const CEC_COURSES: Course[] = [
  buildCourse({
    id: 'cec-bcom',
    slug: 'bcom-bachelor-of-commerce-cec',
    category: 'CEC',
    title: 'B.Com (General / Honours)',
    shortName: 'B.Com',
    subtitle: 'Accounting, corporate laws, taxation, banking, and commercial management',
    featured: true,
    description:
      'B.Com equips CEC students with strong financial accounting, GST & income tax compliance, auditing, and mercantile law—forming the backbone for corporate finance, banking, and professional certifications.',
    eligibility:
      '10+2 in CEC (Civics, Economics, Commerce) with minimum 45–50% aggregate. Note: Select Honours programs (e.g., DU B.Com Hons) allow Accountancy in lieu of Mathematics in CUET-UG—verify current CUET prospectus.',
    eligibilityVerificationNote:
      'Verify CUET-UG subject rules (Accountancy vs Mathematics option) and state university degree cutoffs.',
    requiredSubjects: ['Commerce / Accountancy', 'Economics', 'Civics'],
    duration: '3 Years (or 4 Years Honours)',
    entranceExams: ['CUET-UG', 'State Degree Admission Portals (DOST / OAMDC / Mumbai / Pune)'],
    admissionProcess: [
      'Register for CUET-UG (with Accountancy + Economics + English) or State Degree Counseling',
      'Submit 10+2 CEC marksheets and complete seat allotment',
    ],
    topColleges: [
      { name: 'SRCC / Hansraj / Hindu College (DU)', location: 'New Delhi', type: 'Government' },
      { name: 'Loyola College / MCC', location: 'Chennai, Tamil Nadu', type: 'Autonomous' },
      { name: 'Badruka College / Nizam College', location: 'Hyderabad, Telangana', type: 'Autonomous' },
      { name: 'Symbiosis College of Arts & Commerce', location: 'Pune, Maharashtra', type: 'Autonomous' },
    ],
    careerOpportunities: [
      'Accountant & Tax Consultant',
      'Audit & Assurance Associate',
      'Banking & Financial Operations Officer',
      'Corporate Executive',
    ],
    salaryInfo: {
      entryLevel: 'INR 3.2 – 7.5 LPA',
      midCareer: 'INR 8.0 – 20.0 LPA',
    },
    higherEducationOptions: ['CS / CMA / CA / ACCA', 'MBA Finance', '3-Year LLB'],
    relatedCourseSlugs: ['cec-cs', 'cec-bcom-computers', 'cec-bba'],
    videoResources: CEC_VIDEOS,
  }),
  buildCourse({
    id: 'cec-bcom-computers',
    slug: 'bcom-computers-cec',
    category: 'CEC',
    title: 'B.Com (Computer Applications)',
    shortName: 'B.Com Computers',
    subtitle: 'Digital accounting, Tally Prime, ERP, office automation, and e-commerce',
    description:
      'Ideal for CEC students seeking both commercial accounting and practical software skills—combining business accounting with DBMS, spreadsheets, web commerce, and accounting ERP tools.',
    eligibility: '10+2 in CEC or Commerce stream (minimum 45% aggregate).',
    eligibilityVerificationNote:
      'Check state degree portals (TS DOST, AP OAMDC, etc.) for college-wise intake and computer lab curriculum.',
    requiredSubjects: ['Commerce', 'Economics', 'Civics'],
    duration: '3 Years (6 Semesters)',
    entranceExams: ['State Degree Merit Portals', 'CUET-UG'],
    admissionProcess: [
      'Apply on State Centralized Degree Admission Portal',
      'Verify Intermediate marks and confirm college seat',
    ],
    topColleges: [
      { name: 'Badruka College of Commerce & Arts', location: 'Hyderabad, Telangana', type: 'Autonomous' },
      { name: 'Loyola Academy Degree & PG College', location: 'Secunderabad, Telangana', type: 'Autonomous' },
      { name: 'St. Francis College / Kasturba Gandhi College', location: 'Hyderabad, Telangana', type: 'Autonomous' },
    ],
    careerOpportunities: [
      'Digital Accounting & GST Executive',
      'ERP / Tally Operations Analyst',
      'E-Commerce Operations Coordinator',
      'Banking Back-Office Specialist',
    ],
    salaryInfo: {
      entryLevel: 'INR 2.8 – 5.0 LPA',
      midCareer: 'INR 6.5 – 14.0 LPA',
    },
    higherEducationOptions: ['MBA IT / Finance', 'M.Com', 'PG Diploma in Digital Marketing / Tax'],
    relatedCourseSlugs: ['cec-bcom', 'cec-bba', 'cec-cma'],
    videoResources: CEC_VIDEOS,
  }),
  buildCourse({
    id: 'cec-bba',
    slug: 'bba-bachelor-of-business-administration-cec',
    category: 'CEC',
    title: 'BBA (Bachelor of Business Administration)',
    shortName: 'BBA',
    subtitle: 'Business management, marketing, human resources, and entrepreneurship',
    featured: true,
    description:
      'BBA prepares CEC students for corporate management roles in marketing, HR, operations, retail, and entrepreneurship, while building an early foundation for top MBA programs.',
    eligibility:
      '10+2 in CEC or any stream (45–50% aggregate). Note: While most BBA programs do NOT require Class 12 Mathematics, select programs like DU BMS / NMIMS NPAT / IIM IPM emphasize quantitative aptitude or Maths—verify per college.',
    eligibilityVerificationNote:
      'Check AICTE BBA notifications and confirm whether target university mandates Class 12 Maths (most state/private BBAs accept CEC without Maths).',
    requiredSubjects: ['Commerce', 'Economics', 'Civics', 'English'],
    duration: '3 Years (6 Semesters)',
    entranceExams: ['SET (Symbiosis)', 'CUET-UG (General Test + English)', 'IPU CET', 'Christ Univ Entrance'],
    admissionProcess: [
      'Apply to BBA university entrance tests accepting non-Maths commerce students',
      'Clear aptitude exam and personal interview',
    ],
    topColleges: [
      { name: 'Symbiosis Centre for Management Studies (SCMS)', location: 'Pune / Noida', type: 'Private / Deemed' },
      { name: 'Christ University', location: 'Bengaluru, Karnataka', type: 'Private / Deemed' },
      { name: 'Loyola College / Madras Christian College', location: 'Chennai, Tamil Nadu', type: 'Autonomous' },
      { name: 'Guru Gobind Singh Indraprastha Univ (GGSIPU)', location: 'New Delhi', type: 'Government' },
    ],
    careerOpportunities: [
      'Marketing & Brand Associate',
      'Human Resources Executive',
      'Business Development & Sales Lead',
      'Operations & Supply Chain Coordinator',
    ],
    salaryInfo: {
      entryLevel: 'INR 3.5 – 7.0 LPA',
      midCareer: 'INR 9.0 – 24.0+ LPA (Post-MBA)',
    },
    higherEducationOptions: ['MBA (via CAT / XAT / SNAP)', 'PGDM', 'Digital Marketing & HR Certifications'],
    relatedCourseSlugs: ['cec-bcom', 'cec-ba-llb', 'cec-cs'],
    videoResources: CEC_VIDEOS,
  }),
  buildCourse({
    id: 'cec-ba-economics',
    slug: 'ba-economics-cec',
    category: 'CEC',
    title: 'BA Economics (General / Applied)',
    shortName: 'BA Economics',
    subtitle: 'Economic policy, public finance, banking, and Indian development',
    description:
      'Explores microeconomics, macroeconomics, Indian economic development, international trade, and public finance.',
    eligibility:
      'SUBJECT TO ELIGIBILITY: CEC students without Class 12 Mathematics are eligible for BA Economics / BA (Economics + Public Admin / Pol Sci) at most State and Central Universities, though select Honours programs (like DU BA Hons Economics) strictly mandate Class 12 Mathematics.',
    eligibilityVerificationNote:
      'Always verify whether your chosen university requires Class 12 Mathematics for BA Economics Honours vs BA Programme / Triple-Major Economics.',
    requiredSubjects: ['Economics', 'Commerce / Civics', 'English'],
    duration: '3 Years (or 4 Years Honours)',
    entranceExams: ['CUET-UG', 'State Degree Counseling'],
    admissionProcess: [
      'Verify non-Maths eligibility in target university’s Economics prospectus',
      'Apply via CUET-UG or State Degree Portal',
    ],
    topColleges: [
      { name: 'Nizam College / Osmania University', location: 'Hyderabad, Telangana', type: 'Government' },
      { name: 'Presidency College / Loyola / MCC', location: 'Chennai, Tamil Nadu', type: 'Autonomous' },
      { name: 'University of Mumbai Affiliated Colleges', location: 'Mumbai, Maharashtra', type: 'Government' },
    ],
    careerOpportunities: [
      'Banking & Insurance Officer',
      'Economic Policy & Development Analyst',
      'Business & Market Researcher',
      'Government & Civil Services Aspirant',
    ],
    salaryInfo: {
      entryLevel: 'INR 3.2 – 5.8 LPA',
      midCareer: 'INR 8.0 – 18.0 LPA',
    },
    higherEducationOptions: ['MA Economics / Applied Economics', 'MBA', 'RBI Grade B Prep'],
    relatedCourseSlugs: ['cec-bcom', 'cec-ba-public-admin', 'cec-ba-polsci'],
    videoResources: CEC_VIDEOS,
  }),
  buildCourse({
    id: 'cec-ba-polsci',
    slug: 'ba-political-science-cec',
    category: 'CEC',
    title: 'BA Political Science',
    shortName: 'BA Political Sci',
    subtitle: 'Constitutional governance, public law, policy analysis, and civil services',
    description:
      'Leverages CEC’s Civics foundation to dive into constitutional institutions, public policy, political economy, and administrative law.',
    eligibility: '10+2 in CEC or any stream (minimum 45–50% aggregate).',
    eligibilityVerificationNote:
      'Verify CUET-UG Political Science domain score and university admission rules.',
    requiredSubjects: ['Civics / Political Science', 'Economics', 'English'],
    duration: '3 Years (or 4 Years Honours)',
    entranceExams: ['CUET-UG', 'State University Merit'],
    admissionProcess: [
      'Appear for CUET-UG or apply on state degree portals',
      'Complete merit counseling and document verification',
    ],
    topColleges: [
      { name: 'Hindu College / Miranda House / Kirori Mal (DU)', location: 'New Delhi', type: 'Government' },
      { name: 'Presidency University', location: 'Kolkata, West Bengal', type: 'Government' },
      { name: 'Fergusson College', location: 'Pune, Maharashtra', type: 'Autonomous' },
    ],
    careerOpportunities: [
      'UPSC / State Civil Services Officer',
      'Public Policy & Legislative Fellow',
      'Political Analyst & Journalist',
      'Corporate Public Affairs Specialist',
    ],
    salaryInfo: {
      entryLevel: 'INR 3.2 – 5.8 LPA',
      midCareer: 'INR 8.0 – 20.0 LPA',
    },
    higherEducationOptions: ['3-Year LLB', 'MA Political Science / Public Policy', 'UPSC CSE'],
    relatedCourseSlugs: ['cec-ba-llb', 'cec-ba-public-admin', 'cec-journalism'],
    videoResources: CEC_VIDEOS,
  }),
  buildCourse({
    id: 'cec-ba-public-admin',
    slug: 'ba-public-administration-cec',
    category: 'CEC',
    title: 'BA Public Administration & Governance',
    shortName: 'BA Public Admin',
    subtitle: 'Government administration, public finance, civic bodies, and UPSC/Group-I prep',
    description:
      'Combines CEC’s Civics and Economics strength to study government budgeting, administrative law, public sector enterprises, and citizen service delivery.',
    eligibility: '10+2 in CEC or equivalent (minimum 45% aggregate).',
    eligibilityVerificationNote:
      'Check CUET-UG and state degree portal subject combinations.',
    requiredSubjects: ['Civics', 'Economics', 'Commerce'],
    duration: '3 Years',
    entranceExams: ['CUET-UG', 'State UG Admission Portals'],
    admissionProcess: [
      'Apply through State UG Portal (DOST/OAMDC) or CUET-UG',
      'Verify marksheets and confirm seat',
    ],
    topColleges: [
      { name: 'Osmania University / Nizam College', location: 'Hyderabad, Telangana', type: 'Government' },
      { name: 'Panjab University', location: 'Chandigarh', type: 'Government' },
      { name: 'University of Rajasthan', location: 'Jaipur, Rajasthan', type: 'Government' },
    ],
    careerOpportunities: [
      'State Group-I / Group-II Services Officer',
      'UPSC Civil Services Officer',
      'Municipal & Smart-City Project Coordinator',
      'PSU Administrative Officer',
    ],
    salaryInfo: {
      entryLevel: 'INR 3.2 – 6.0 LPA',
      midCareer: 'INR 8.5 – 19.0 LPA',
    },
    higherEducationOptions: ['MA Public Administration', 'Master of Public Policy', 'LLB'],
    relatedCourseSlugs: ['cec-ba-polsci', 'cec-bsw', 'cec-ba-llb'],
    videoResources: CEC_VIDEOS,
  }),
  buildCourse({
    id: 'cec-ba-llb',
    slug: 'ba-llb-integrated-law-cec',
    category: 'CEC',
    title: 'BA LLB / BBA LLB (5-Year Integrated Law)',
    shortName: 'BA / BBA LLB',
    subtitle: 'Corporate law, constitutional litigation, tax law, and judiciary',
    featured: true,
    description:
      'CEC students have an extraordinary advantage in 5-year Integrated Law (BA LLB or BBA LLB)—combining Civics (constitutional & political literacy) with Commerce & Economics (corporate, tax, and contract law).',
    eligibility: '10+2 in CEC or any stream with minimum 45% aggregate (40% for SC/ST per BCI/CLAT norms).',
    eligibilityVerificationNote:
      'Verify Bar Council of India (BCI) recognition and current CLAT, AILET, SLAT, or State LAWCET notifications.',
    requiredSubjects: ['Civics', 'Economics', 'Commerce', 'English'],
    duration: '5 Years (10 Semesters)',
    entranceExams: ['CLAT', 'AILET', 'SLAT', 'MH-CET Law', 'TS/AP LAWCET'],
    admissionProcess: [
      'Appear for CLAT / AILET / State LAWCET / SLAT',
      'Complete NLU Consortium or State Law Counseling',
      'Verify BCI college approval and enroll',
    ],
    topColleges: [
      { name: 'NLSIU Bengaluru / NALSAR Hyderabad', location: 'Bengaluru / Hyderabad', type: 'National Institute' },
      { name: 'NLU Delhi / Gujarat NLU (BBA LLB)', location: 'New Delhi / Gandhinagar', type: 'National Institute' },
      { name: 'Symbiosis Law School Pune', location: 'Pune, Maharashtra', type: 'Private / Deemed' },
      { name: 'Osmania University Law College / GLC Mumbai', location: 'Hyderabad / Mumbai', type: 'Government' },
    ],
    careerOpportunities: [
      'Corporate & Taxation Lawyer',
      'M&A / Banking Legal Counsel',
      'High Court / Supreme Court Advocate',
      'Judicial Services Magistrate',
    ],
    salaryInfo: {
      entryLevel: 'INR 5.0 – 16.0 LPA (Top NLUs / Corporate Law Firms)',
      midCareer: 'INR 15.0 – 45.0+ LPA',
    },
    higherEducationOptions: ['LL.M Corporate / Tax Law', 'Company Secretary (CS)', 'Judicial Services'],
    relatedCourseSlugs: ['cec-cs', 'cec-ba-polsci', 'cec-bcom'],
    videoResources: CEC_VIDEOS,
  }),
  buildCourse({
    id: 'cec-journalism',
    slug: 'journalism-mass-communication-cec',
    category: 'CEC',
    title: 'Journalism and Mass Communication (BJMC / BA JMC)',
    shortName: 'Journalism & Media',
    subtitle: 'Business journalism, political reporting, digital media, and PR',
    description:
      'Combines CEC’s civic & economic fluency with broadcast news, investigative business reporting, digital storytelling, advertising, and public relations.',
    eligibility: '10+2 in CEC or any stream (minimum 45–50% aggregate).',
    eligibilityVerificationNote:
      'Check CUET-UG, IPU CET BJMC, and university media entrance schedules.',
    requiredSubjects: ['English', 'Civics', 'Economics'],
    duration: '3 Years',
    entranceExams: ['CUET-UG', 'IPU CET BJMC', 'SET (SIMC)', 'JMI Entrance'],
    admissionProcess: [
      'Apply for media entrance test or CUET-UG',
      'Complete personal interview / writing test',
    ],
    topColleges: [
      { name: 'University of Delhi (DCAC / Kalindi / IP College)', location: 'New Delhi', type: 'Government' },
      { name: 'Symbiosis Centre for Media & Communication', location: 'Pune, Maharashtra', type: 'Private / Deemed' },
      { name: 'St. Xavier’s / Loyola / MCC', location: 'Mumbai / Chennai', type: 'Autonomous' },
    ],
    careerOpportunities: [
      'Business & Financial Journalist',
      'Political Correspondent & News Anchor',
      'Corporate Communications & PR Manager',
      'Digital Content & Media Strategist',
    ],
    salaryInfo: {
      entryLevel: 'INR 3.2 – 6.0 LPA',
      midCareer: 'INR 8.0 – 19.0 LPA',
    },
    higherEducationOptions: ['PG Diploma IIMC / ACJ', 'MA Mass Communication', 'MBA Media Management'],
    relatedCourseSlugs: ['cec-ba-polsci', 'cec-bba', 'cec-bsw'],
    videoResources: CEC_VIDEOS,
  }),
  buildCourse({
    id: 'cec-bsw',
    slug: 'bachelor-of-social-work-cec',
    category: 'CEC',
    title: 'Bachelor of Social Work (BSW)',
    shortName: 'BSW',
    subtitle: 'CSR, community development, microfinance, and social impact leadership',
    description:
      'Connects CEC’s economics and civics understanding with grassroots community leadership, CSR management, financial inclusion, and welfare policy.',
    eligibility: '10+2 in CEC or any stream (minimum 45–50% aggregate).',
    eligibilityVerificationNote:
      'Verify TISS CUET-UG, JMI, and UGC-approved social work school notifications.',
    requiredSubjects: ['Civics', 'Economics', 'English'],
    duration: '3 Years (with Supervised Fieldwork)',
    entranceExams: ['CUET-UG', 'University Interviews'],
    admissionProcess: [
      'Appear for CUET-UG or university social work test',
      'Attend fieldwork aptitude interview',
    ],
    topColleges: [
      { name: 'TISS Campuses', location: 'Tuljapur / Guwahati', type: 'National Institute' },
      { name: 'Madras School of Social Work', location: 'Chennai, Tamil Nadu', type: 'Autonomous' },
      { name: 'Christ University / Rajagiri College', location: 'Bengaluru / Kochi', type: 'Autonomous' },
    ],
    careerOpportunities: [
      'CSR & Sustainability Officer',
      'Microfinance & Livelihoods Manager',
      'NGO Program Coordinator',
      'Government Social Welfare Officer',
    ],
    salaryInfo: {
      entryLevel: 'INR 3.0 – 5.2 LPA',
      midCareer: 'INR 7.0 – 15.0 LPA',
    },
    higherEducationOptions: ['MSW (TISS / DSSW)', 'MBA Rural Management (IRMA)', 'MA Public Policy'],
    relatedCourseSlugs: ['cec-ba-public-admin', 'cec-ba-polsci', 'cec-journalism'],
    videoResources: CEC_VIDEOS,
  }),
  buildCourse({
    id: 'cec-ca',
    slug: 'chartered-accountancy-ca-cec',
    category: 'CEC',
    title: 'Chartered Accountancy (CA — Subject to ICAI Eligibility & Aptitude)',
    shortName: 'CA (ICAI)',
    subtitle: 'Auditing, taxation & corporate finance open to 10+2 Commerce students',
    description:
      'ICAI permits ALL 10+2 Commerce/CEC students (even without Class 12 Mathematics) to register for CA Foundation. However, CA Foundation Paper 3 (Quantitative Aptitude) tests Business Mathematics, Logical Reasoning, and Statistics—so CEC students should build extra practice in quantitative math.',
    eligibility:
      'Passed 10+2 from a recognized board (Class 12 Mathematics is NOT mandatory for ICAI CA Foundation registration, though quantitative math is tested in Foundation Paper 3).',
    eligibilityVerificationNote:
      'Verify current ICAI New Scheme registration deadlines and Foundation syllabus requirements on icai.org.',
    requiredSubjects: ['Accounting', 'Business Laws', 'Quantitative Aptitude (Foundation Paper 3)', 'Business Economics'],
    duration: '4.5 to 5 Years (Usually pursued alongside B.Com)',
    entranceExams: ['ICAI CA Foundation', 'CA Intermediate', 'CA Final'],
    admissionProcess: [
      'Register on ICAI SSP Portal for CA Foundation',
      'Dedicatedly bridge Business Mathematics & Statistics for Paper 3',
      'Clear Foundation -> Intermediate -> 2-Year Articleship -> CA Final',
    ],
    topColleges: [
      { name: 'Institute of Chartered Accountants of India (ICAI)', location: 'Pan-India Chapters', type: 'National Institute' },
    ],
    careerOpportunities: [
      'Chartered Accountant / Statutory Auditor',
      'Taxation & GST Advisory Partner',
      'Corporate Finance Controller / CFO',
      'Forensic Audit Specialist',
    ],
    salaryInfo: {
      entryLevel: 'INR 8.0 – 13.0 LPA (Newly Qualified CA)',
      midCareer: 'INR 18.0 – 50.0+ LPA',
    },
    higherEducationOptions: ['CFA / ACCA / DISA', 'MBA Finance'],
    relatedCourseSlugs: ['cec-cma', 'cec-cs', 'cec-bcom'],
    videoResources: CEC_VIDEOS,
  }),
  buildCourse({
    id: 'cec-cma',
    slug: 'cost-management-accountancy-cma-cec',
    category: 'CEC',
    title: 'Cost and Management Accountancy (CMA — ICMAI)',
    shortName: 'CMA (ICMAI)',
    subtitle: 'Cost auditing, industrial accounting, and corporate financial planning',
    description:
      'Open to all 10+2 CEC students via CMA Foundation—focusing on cost accounting, corporate budgeting, indirect/direct taxes, and financial strategy for manufacturing and service enterprises.',
    eligibility: '10+2 pass from recognized board (no Class 12 Maths restriction for registration; quantitative math/stats covered in Foundation).',
    eligibilityVerificationNote:
      'Verify ICMAI prospectus and practical training rules on icmai.in.',
    requiredSubjects: ['Business Laws', 'Financial & Cost Accounting', 'Business Math & Stats (Foundation)', 'Economics'],
    duration: '3.5 to 4.5 Years',
    entranceExams: ['ICMAI CMA Foundation', 'CMA Intermediate', 'CMA Final'],
    admissionProcess: [
      'Register with ICMAI for CMA Foundation alongside B.Com',
      'Clear Foundation, Intermediate, 15-month training, and CMA Final',
    ],
    topColleges: [
      { name: 'Institute of Cost Accountants of India (ICMAI)', location: 'Kolkata HQ & Regional Centers', type: 'National Institute' },
    ],
    careerOpportunities: [
      'Cost Accountant (PSUs & Large Industries)',
      'FP&A & Budgeting Manager',
      'Tax & Cost Auditor',
      'Financial Advisory Consultant',
    ],
    salaryInfo: {
      entryLevel: 'INR 6.5 – 11.0 LPA',
      midCareer: 'INR 14.0 – 32.0 LPA',
    },
    higherEducationOptions: ['MBA Finance', 'US CMA', 'CA / CS'],
    relatedCourseSlugs: ['cec-ca', 'cec-cs', 'cec-bcom'],
    videoResources: CEC_VIDEOS,
  }),
  buildCourse({
    id: 'cec-cs',
    slug: 'company-secretary-cs-cec',
    category: 'CEC',
    title: 'Company Secretary (CS — ICSI CSEET Route)',
    shortName: 'Company Secretary (CS)',
    subtitle: 'Ideal corporate law, governance & SEBI compliance career for CEC students',
    featured: true,
    description:
      'Company Secretary (CS) is one of the strongest natural fits for CEC students—centering on corporate law, constitutional & mercantile law, SEBI compliance, board governance, and economics without heavy calculus.',
    eligibility: '10+2 passed in any stream (CEC is an ideal match) eligible for ICSI CSEET.',
    eligibilityVerificationNote:
      'Verify ICSI CSEET registration windows and 21-month practical training guidelines on icsi.edu.',
    requiredSubjects: ['Business Communication', 'Legal Aptitude & Logical Reasoning', 'Economic & Business Environment'],
    duration: '3 to 4 Years (CSEET -> Executive -> Professional + Training)',
    entranceExams: ['ICSI CSEET', 'CS Executive', 'CS Professional'],
    admissionProcess: [
      'Register for ICSI CSEET online/proctored exam after 10+2',
      'Clear CSEET -> CS Executive -> CS Professional + 21 months training',
    ],
    topColleges: [
      { name: 'Institute of Company Secretaries of India (ICSI)', location: 'New Delhi HQ & Regional Councils', type: 'National Institute' },
    ],
    careerOpportunities: [
      'Company Secretary & Chief Compliance Officer',
      'Corporate Legal & M&A Advisor',
      'SEBI & Capital Markets Compliance Specialist',
      'Independent Secretarial Auditor',
    ],
    salaryInfo: {
      entryLevel: 'INR 6.0 – 10.0 LPA',
      midCareer: 'INR 14.0 – 35.0+ LPA',
    },
    higherEducationOptions: ['3-Year LLB', 'MBA Corporate Governance / Finance'],
    relatedCourseSlugs: ['cec-ba-llb', 'cec-cma', 'cec-bcom'],
    videoResources: CEC_VIDEOS,
  }),
];
