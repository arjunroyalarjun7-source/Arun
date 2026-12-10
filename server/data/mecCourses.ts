import type { Course } from '../../shared/types.ts';
import { buildCourse } from './courseBuilder.ts';

const MEC_VIDEOS = [
  {
    title: 'CA Foundation Explained: Eligibility, Subjects, Pattern & Roadmap After 12th',
    channel: 'AKS Commerce Academy (External YouTube)',
    youtubeId: 'FovhpuZ6Xp4',
    durationLabel: '10:40',
    topicNote: 'Complete breakdown of ICAI CA Foundation route ideal for MEC students.',
  },
  {
    title: 'How to Start Chartered Accountancy Preparation Step-by-Step',
    channel: 'Next Toppers Commerce (External YouTube)',
    youtubeId: 'C-N1Ckrgfrg',
    durationLabel: '09:15',
    topicNote: 'Planning Commerce + Quantitative Aptitude alongside undergraduate studies.',
  },
];

export const MEC_COURSES: Course[] = [
  buildCourse({
    id: 'mec-bcom',
    slug: 'bcom-bachelor-of-commerce-mec',
    category: 'MEC',
    title: 'B.Com (General / Honours)',
    shortName: 'B.Com (Hons)',
    subtitle: 'Financial accounting, corporate taxation, auditing, and commercial law',
    featured: true,
    description:
      'B.Com (Honours / General) is the gold-standard undergraduate degree in accounting, corporate finance, GST/direct taxation, business economics, and auditing—pairing seamlessly with CA, CMA, or MBA preparation.',
    eligibility: '10+2 in MEC (Mathematics, Economics, Commerce) with minimum 45–50% aggregate (higher cutoffs at top colleges).',
    eligibilityVerificationNote:
      'Verify CUET-UG domain requirements (Accountancy / Book Keeping or Mathematics compulsory for DU B.Com Hons).',
    requiredSubjects: ['Commerce / Accountancy', 'Economics', 'Mathematics'],
    duration: '3 Years (or 4 Years Honours under NEP)',
    entranceExams: ['CUET-UG', 'NPAT (NMIMS)', 'SET / Christ Univ Entrance', 'State Degree Merit'],
    admissionProcess: [
      'Appear for CUET-UG (English + Accountancy/Maths + Commerce/Econ)',
      'Apply through DU CSAS, BHU, or State Degree Portals (DOST/OAMDC)',
      'Verify marks and lock college allotment',
    ],
    topColleges: [
      { name: 'SRCC (Shri Ram College of Commerce, DU)', location: 'New Delhi', type: 'Government' },
      { name: 'Loyola College', location: 'Chennai, Tamil Nadu', type: 'Autonomous' },
      { name: 'St. Xavier’s College', location: 'Mumbai / Kolkata', type: 'Autonomous' },
      { name: 'Narsee Monjee College of Commerce & Economics', location: 'Mumbai, Maharashtra', type: 'Autonomous' },
    ],
    careerOpportunities: [
      'Financial & Tax Accountant',
      'Audit Associate (Big 4 Accounting Firms)',
      'Banking & Treasury Executive',
      'Corporate Finance Analyst',
    ],
    salaryInfo: {
      entryLevel: 'INR 3.5 – 8.0 LPA (Higher at SRCC / St. Xavier’s)',
      midCareer: 'INR 9.0 – 22.0 LPA',
    },
    higherEducationOptions: ['CA / CMA / CS / ACCA / CFA', 'M.Com', 'MBA Finance'],
    relatedCourseSlugs: ['mec-ca', 'mec-bcom-computers', 'mec-financial-management'],
    videoResources: MEC_VIDEOS,
  }),
  buildCourse({
    id: 'mec-bcom-computers',
    slug: 'bcom-computers-mec',
    category: 'MEC',
    title: 'B.Com (Computer Applications)',
    shortName: 'B.Com Computers',
    subtitle: 'Commerce accounting fused with ERP systems, Tally, SQL, Python, and e-commerce tech',
    description:
      'Bridges commercial accounting with practical IT systems—covering Tally Prime, SAP/ERP fundamentals, DBMS, web commerce, and business data tools.',
    eligibility: '10+2 in MEC or CEC (minimum 45% aggregate).',
    eligibilityVerificationNote:
      'Verify State Degree Centralized Counseling (DOST, OAMDC, etc.) and university syllabus structure.',
    requiredSubjects: ['Commerce', 'Economics', 'Mathematics'],
    duration: '3 Years (6 Semesters)',
    entranceExams: ['State Degree Merit Counseling', 'CUET-UG'],
    admissionProcess: [
      'Apply through State UG Degree Portal or university admission form',
      'Select B.Com (Computer Applications) specialization',
    ],
    topColleges: [
      { name: 'Osmania University / Badruka College of Commerce', location: 'Hyderabad, Telangana', type: 'Autonomous' },
      { name: 'Loyola Academy', location: 'Secunderabad, Telangana', type: 'Autonomous' },
      { name: 'Christ University / St. Joseph’s Univ', location: 'Bengaluru, Karnataka', type: 'Autonomous' },
    ],
    careerOpportunities: [
      'ERP / SAP Finance Associate',
      'FinTech Operations Analyst',
      'GST & Digital Accounting Specialist',
      'Business Reporting Analyst',
    ],
    salaryInfo: {
      entryLevel: 'INR 3.0 – 5.5 LPA',
      midCareer: 'INR 7.5 – 15.0 LPA',
    },
    higherEducationOptions: ['MCA (subject to Maths eligibility — MEC qualifies!)', 'MBA Systems / Finance', 'M.Com'],
    relatedCourseSlugs: ['mec-bcom', 'mec-bca', 'mec-business-analytics'],
    videoResources: MEC_VIDEOS,
  }),
  buildCourse({
    id: 'mec-bba',
    slug: 'bba-bachelor-of-business-administration-mec',
    category: 'MEC',
    title: 'BBA (Bachelor of Business Administration)',
    shortName: 'BBA',
    subtitle: 'Corporate management, marketing strategy, HR, operations, and entrepreneurship',
    featured: true,
    description:
      'BBA builds general management leadership across finance, marketing, operations, supply chain, and venture creation—plus direct 5-year Integrated BBA+MBA pathways at IIMs via IPMAT.',
    eligibility: '10+2 in MEC or any stream (50–60% minimum aggregate; Mathematics mandatory at DU BMS/BFIA and IIM Indore/Rohtak quantitative sections).',
    eligibilityVerificationNote:
      'Verify AICTE BBA norms (under AICTE since 2024-25) and IPMAT / CUET-UG / NPAT / SET entrance brochures.',
    requiredSubjects: ['Mathematics (required for DU BMS / IIM IPM)', 'Economics', 'Commerce'],
    duration: '3 Years BBA (or 5 Years Integrated IPM at IIMs)',
    entranceExams: ['IPMAT (IIM Indore / Rohtak / Ranchi)', 'JIPMAT', 'CUET-UG (DU BMS/BBA-FIA)', 'NPAT / SET'],
    admissionProcess: [
      'Appear for IPMAT / CUET-UG / NPAT / SET',
      'Clear Personal Interview / Written Ability Test',
      'Complete seat confirmation',
    ],
    topColleges: [
      { name: 'Shaheed Sukhdev College of Business Studies (SSCBS, DU)', location: 'New Delhi', type: 'Government' },
      { name: 'IIM Indore / IIM Rohtak (5-Year IPM)', location: 'Indore / Rohtak', type: 'National Institute' },
      { name: 'NMIMS Anil Surendra Modi School of Commerce', location: 'Mumbai, Maharashtra', type: 'Private / Deemed' },
      { name: 'Symbiosis Centre for Management Studies (SCMS)', location: 'Pune, Maharashtra', type: 'Private / Deemed' },
    ],
    careerOpportunities: [
      'Management Trainee & Business Consultant',
      'Financial & Investment Analyst',
      'Brand & Digital Marketing Manager',
      'Startup Founder / Operations Lead',
    ],
    salaryInfo: {
      entryLevel: 'INR 4.5 – 10.0 LPA (Higher at SSCBS / IPM)',
      midCareer: 'INR 12.0 – 30.0+ LPA (Post-MBA)',
    },
    higherEducationOptions: ['MBA (IIMs via CAT)', 'CFA / FRM', 'MS Business Analytics'],
    relatedCourseSlugs: ['mec-financial-management', 'mec-business-analytics', 'mec-bcom'],
    videoResources: MEC_VIDEOS,
  }),
  buildCourse({
    id: 'mec-bca',
    slug: 'bca-for-mec-students',
    category: 'MEC',
    title: 'BCA (Subject to University Eligibility)',
    shortName: 'BCA (MEC)',
    subtitle: 'Software engineering & FinTech application development for Commerce + Maths students',
    description:
      'Because MEC includes Mathematics, MEC students meet the Mathematics prerequisite required by most Indian universities for BCA—enabling a smooth pivot into software engineering and FinTech.',
    eligibility:
      'SUBJECT TO ELIGIBILITY: Most universities accept 10+2 Commerce/Arts provided Mathematics (or Computer Science/IT) was studied in Class 12 with 45–50% aggregate. Always verify the specific university’s BCA/AICTE notification.',
    eligibilityVerificationNote:
      'Check individual university prospectus (e.g., GGSIPU, Christ, Symbiosis, State Universities) to confirm MEC Mathematics acceptance.',
    requiredSubjects: ['Mathematics (from MEC)', 'English'],
    duration: '3 Years (6 Semesters)',
    entranceExams: ['IPU CET', 'SET (SICSR)', 'CUET-UG', 'University Entrance Tests'],
    admissionProcess: [
      'Verify Class 12 Mathematics eligibility in target BCA prospectus',
      'Appear for university entrance test / CUET-UG',
      'Complete counseling and enrollment',
    ],
    topColleges: [
      { name: 'Symbiosis Institute of Computer Studies (SICSR)', location: 'Pune, Maharashtra', type: 'Private / Deemed' },
      { name: 'Christ University', location: 'Bengaluru, Karnataka', type: 'Private / Deemed' },
      { name: 'GGSIPU (MSI / VIPS)', location: 'New Delhi', type: 'Government' },
    ],
    careerOpportunities: [
      'Software & FinTech Application Developer',
      'ERP / Banking Systems Engineer',
      'Web & Cloud Developer',
      'Business Systems Analyst',
    ],
    salaryInfo: {
      entryLevel: 'INR 3.5 – 6.5 LPA',
      midCareer: 'INR 9.0 – 20.0 LPA',
    },
    higherEducationOptions: ['MCA (MEC students with 12th Maths qualify for NIMCET!)', 'MBA IT / FinTech'],
    relatedCourseSlugs: ['mec-bcom-computers', 'mec-business-analytics', 'bca-bachelor-of-computer-applications'],
    videoResources: MEC_VIDEOS,
  }),
  buildCourse({
    id: 'mec-ba-economics',
    slug: 'ba-economics-mec',
    category: 'MEC',
    title: 'BA Economics (Honours)',
    shortName: 'BA Econ (Hons)',
    subtitle: 'Mathematical economics, econometrics, monetary policy, and quantitative markets',
    description:
      'Having Class 12 Mathematics in MEC unlocks elite BA (Honours) Economics programs across India—combining micro/macro theory with calculus, linear algebra, and econometrics.',
    eligibility:
      '10+2 with Mathematics and Economics (minimum 50% aggregate; Mathematics is strictly compulsory at DU, St. Xavier’s, Ashoka, and GIPE).',
    eligibilityVerificationNote:
      'Confirm CUET-UG Mathematics domain test requirement for Economics Honours seats.',
    requiredSubjects: ['Mathematics (Compulsory for top Hons)', 'Economics', 'English'],
    duration: '3 Years (or 4 Years Honours)',
    entranceExams: ['CUET-UG', 'University Merit / Entrance'],
    admissionProcess: [
      'Select Mathematics + Economics + English in CUET-UG',
      'Apply via DU CSAS / Central / Autonomous college portals',
    ],
    topColleges: [
      { name: 'St. Stephen’s / SRCC / Hindu / LSR (DU)', location: 'New Delhi', type: 'Government' },
      { name: 'Gokhale Institute of Politics & Economics (GIPE)', location: 'Pune, Maharashtra', type: 'Private / Deemed' },
      { name: 'Madras School of Economics / Loyola College', location: 'Chennai, Tamil Nadu', type: 'Autonomous' },
      { name: 'Presidency University', location: 'Kolkata, West Bengal', type: 'Government' },
    ],
    careerOpportunities: [
      'Economist & Macroeconomic Forecaster',
      'Investment Banking & Equity Research Analyst',
      'Data & Econometric Modeler',
      'RBI Grade B / Indian Economic Service',
    ],
    salaryInfo: {
      entryLevel: 'INR 5.0 – 11.0 LPA (Top Honours Colleges)',
      midCareer: 'INR 12.0 – 28.0+ LPA',
    },
    higherEducationOptions: ['MA/M.Sc Economics (DSE / ISI MSQE / IGIDR)', 'CFA', 'MBA Finance'],
    relatedCourseSlugs: ['mec-economics-finance', 'mec-bsc-statistics', 'mec-financial-management'],
    videoResources: MEC_VIDEOS,
  }),
  buildCourse({
    id: 'mec-bsc-statistics',
    slug: 'bsc-statistics-mec',
    category: 'MEC',
    title: 'B.Sc Statistics (Subject to Eligibility)',
    shortName: 'B.Sc Statistics',
    subtitle: 'Actuarial science, probability, risk modeling, and quantitative analytics',
    description:
      'Trains students in probability distributions, statistical inference, regression, and actuarial mathematics.',
    eligibility:
      'SUBJECT TO ELIGIBILITY: While B.Sc Statistics strictly requires Mathematics in Class 12, certain universities allow MEC students with Mathematics, whereas some state universities restrict B.Sc admission to Science-stream students (MPC). Verify university rules!',
    eligibilityVerificationNote:
      'Check CUET-UG (DU allows any stream with Mathematics for B.Sc Hons Statistics) vs State university Science-stream rules before applying.',
    requiredSubjects: ['Mathematics (Compulsory)', 'Economics / Commerce'],
    duration: '3 Years (or 4 Years Honours)',
    entranceExams: ['CUET-UG', 'ISI B.Stat (open to any 12th with Maths & English)', 'Autonomous College Merit'],
    admissionProcess: [
      'Verify whether target college allows Commerce+Maths (MEC) into B.Sc Statistics',
      'Appear for CUET-UG (Mathematics mandatory) or ISI Admission Test',
    ],
    topColleges: [
      { name: 'University of Delhi (Hindu / LSR / Ramjas)', location: 'New Delhi', type: 'Government' },
      { name: 'Indian Statistical Institute (ISI B.Stat)', location: 'Kolkata, West Bengal', type: 'National Institute' },
      { name: 'St. Xavier’s College', location: 'Mumbai / Kolkata', type: 'Autonomous' },
    ],
    careerOpportunities: [
      'Actuarial Analyst (Insurance & Pensions)',
      'Quantitative Risk Modeler',
      'Data Scientist & Market Research Analyst',
      'Indian Statistical Service (post-M.Sc)',
    ],
    salaryInfo: {
      entryLevel: 'INR 4.5 – 9.5 LPA',
      midCareer: 'INR 12.0 – 28.0 LPA',
    },
    higherEducationOptions: ['M.Stat / M.Sc Statistics', 'Actuarial Science (IAI / IFOA)', 'MBA Analytics'],
    relatedCourseSlugs: ['mec-business-analytics', 'mec-ba-economics', 'mec-economics-finance'],
    videoResources: MEC_VIDEOS,
  }),
  buildCourse({
    id: 'mec-financial-management',
    slug: 'financial-management-mec',
    category: 'MEC',
    title: 'Financial Management (B.Com / BBA Finance & Investment)',
    shortName: 'Financial Mgmt',
    subtitle: 'Corporate finance, investment banking, portfolio valuation, and capital markets',
    description:
      'Focuses on corporate capital budgeting, equity & bond valuation, derivatives, mergers & acquisitions, and treasury risk management.',
    eligibility: '10+2 in MEC with Mathematics & Commerce (50–60% aggregate).',
    eligibilityVerificationNote:
      'Verify DU BBA-FIA (requires Mathematics in Class 12 via CUET-UG) and Mumbai Univ BFM / BBA Finance cutoffs.',
    requiredSubjects: ['Mathematics', 'Economics', 'Commerce'],
    duration: '3 Years (6 Semesters)',
    entranceExams: ['CUET-UG (DU BBA-FIA)', 'NPAT', 'SET', 'University Merit'],
    admissionProcess: [
      'Apply for CUET-UG / NPAT / University Financial Markets admissions',
      'Complete counseling and interview rounds',
    ],
    topColleges: [
      { name: 'Shaheed Sukhdev College of Business Studies (BBA-FIA, DU)', location: 'New Delhi', type: 'Government' },
      { name: 'HR College / Jai Hind College (BFM)', location: 'Mumbai, Maharashtra', type: 'Autonomous' },
      { name: 'Christ University (BBA Finance & Accountancy)', location: 'Bengaluru, Karnataka', type: 'Private / Deemed' },
    ],
    careerOpportunities: [
      'Investment Banking Analyst',
      'Equity Research & Wealth Manager',
      'Corporate Treasury & FP&A Analyst',
      'Credit Risk Underwriter',
    ],
    salaryInfo: {
      entryLevel: 'INR 4.5 – 10.5 LPA',
      midCareer: 'INR 12.0 – 32.0+ LPA',
    },
    higherEducationOptions: ['CFA (Chartered Financial Analyst)', 'MBA Finance', 'FRM'],
    relatedCourseSlugs: ['mec-economics-finance', 'mec-ca', 'mec-banking-finance'],
    videoResources: MEC_VIDEOS,
  }),
  buildCourse({
    id: 'mec-ca',
    slug: 'chartered-accountancy-ca-mec',
    category: 'MEC',
    title: 'Chartered Accountancy (CA — ICAI Foundation Route)',
    shortName: 'Chartered Accountancy (CA)',
    subtitle: 'Premier statutory audit, taxation, corporate advisory & CFO track by ICAI',
    featured: true,
    description:
      'Administered by the Institute of Chartered Accountants of India (ICAI), CA is India’s highest accounting and auditing qualification—spanning CA Foundation, CA Intermediate, 2-year Articleship, and CA Final.',
    eligibility:
      'Passed 10+2 (MEC is ideal due to strong Quantitative Aptitude & Accounting alignment). Register with ICAI after 10th/12th to appear for CA Foundation.',
    eligibilityVerificationNote:
      'Follow official ICAI New Scheme of Education and Training (icai.org) for Foundation, Intermediate, Self-Paced Online Modules (SPOM), and Articleship timelines.',
    requiredSubjects: ['Accounting', 'Business Laws', 'Quantitative Aptitude (Maths/Stats/LR)', 'Business Economics'],
    duration: '4.5 to 5 Years (Concurrent with B.Com Recommended)',
    entranceExams: ['ICAI CA Foundation', 'CA Intermediate', 'CA Final'],
    admissionProcess: [
      'Register on ICAI SSP Portal for CA Foundation',
      'Qualify CA Foundation (4 papers) and register for CA Intermediate',
      'Clear both groups of CA Intermediate + complete ICITSS training',
      'Complete 2-year Articleship + SPOM + qualify CA Final',
    ],
    topColleges: [
      { name: 'Institute of Chartered Accountants of India (ICAI BoS)', location: 'Pan-India Chapters', type: 'National Institute' },
      { name: 'Paired with DU / Mumbai / Osmania B.Com Colleges', location: 'Pan-India', type: 'Autonomous' },
    ],
    careerOpportunities: [
      'Practicing Chartered Accountant (Statutory Auditor)',
      'Big 4 Audit / Tax / Deal Advisory Manager',
      'Chief Financial Officer (CFO)',
      'Insolvency & Valuation Professional',
    ],
    salaryInfo: {
      entryLevel: 'INR 8.0 – 13.0 LPA (Newly Qualified CA)',
      midCareer: 'INR 18.0 – 50.0+ LPA',
    },
    higherEducationOptions: ['CFA / CPA / ACCA', 'ICAI Post-Qualification Diplomas (DISA, International Tax)', 'MBA'],
    relatedCourseSlugs: ['mec-cma', 'mec-cs', 'mec-bcom'],
    videoResources: MEC_VIDEOS,
  }),
  buildCourse({
    id: 'mec-cma',
    slug: 'cost-management-accountancy-cma-mec',
    category: 'MEC',
    title: 'Cost and Management Accountancy (CMA — ICMAI)',
    shortName: 'CMA (ICMAI)',
    subtitle: 'Strategic cost control, management accounting, pricing, and industrial finance',
    description:
      'Regulated by the Institute of Cost Accountants of India (ICMAI), CMA trains financial strategists in cost auditing, management accounting, ERP budgeting, and corporate profitability.',
    eligibility: '10+2 from recognized board (MEC provides strong math/commerce advantage) for CMA Foundation registration.',
    eligibilityVerificationNote:
      'Verify ICMAI Syllabus 2022/current notifications and practical training rules on icmai.in.',
    requiredSubjects: ['Fundamentals of Business Laws', 'Financial & Cost Accounting', 'Business Mathematics & Statistics', 'Economics'],
    duration: '3.5 to 4.5 Years (Foundation -> Intermediate -> Final)',
    entranceExams: ['ICMAI CMA Foundation', 'CMA Intermediate', 'CMA Final'],
    admissionProcess: [
      'Register with ICMAI for CMA Foundation (can pursue alongside B.Com)',
      'Clear Foundation, Intermediate (2 groups), and 15-month practical training',
      'Clear CMA Final to earn ACMA membership',
    ],
    topColleges: [
      { name: 'Institute of Cost Accountants of India (ICMAI)', location: 'Kolkata HQ & Regional Chapters', type: 'National Institute' },
    ],
    careerOpportunities: [
      'Cost & Management Accountant in Manufacturing / PSUs',
      'Financial Planning & Analysis (FP&A) Lead',
      'Internal & Cost Auditor',
      'Finance Controller',
    ],
    salaryInfo: {
      entryLevel: 'INR 6.5 – 11.0 LPA (Qualified CMA)',
      midCareer: 'INR 14.0 – 32.0 LPA',
    },
    higherEducationOptions: ['US CMA / CFA', 'MBA Finance', 'CA'],
    relatedCourseSlugs: ['mec-ca', 'mec-cs', 'mec-financial-management'],
    videoResources: MEC_VIDEOS,
  }),
  buildCourse({
    id: 'mec-cs',
    slug: 'company-secretary-cs-mec',
    category: 'MEC',
    title: 'Company Secretary (CS — ICSI CSEET Route)',
    shortName: 'Company Secretary (CS)',
    subtitle: 'Corporate governance, SEBI compliance, company law, and board advisory',
    description:
      'Regulated by the Institute of Company Secretaries of India (ICSI), CS produces key managerial personnel (KMP) specializing in Company Law, SEBI regulations, M&A compliance, and corporate governance.',
    eligibility: '10+2 passed students can register for CSEET (CS Executive Entrance Test) under ICSI.',
    eligibilityVerificationNote:
      'Check official ICSI CSEET schedules, executive registration cutoffs, and 21-month practical training rules on icsi.edu.',
    requiredSubjects: ['Business Communication', 'Legal Aptitude', 'Economics', 'Current Affairs'],
    duration: '3 to 4 Years (CSEET -> Executive -> Professional + Training)',
    entranceExams: ['ICSI CSEET', 'CS Executive', 'CS Professional'],
    admissionProcess: [
      'Appear for ICSI CSEET online/center test after 10+2',
      'Register for CS Executive and CS Professional examinations',
      'Complete 21-month mandatory management training',
    ],
    topColleges: [
      { name: 'Institute of Company Secretaries of India (ICSI)', location: 'New Delhi HQ & Regional Councils', type: 'National Institute' },
    ],
    careerOpportunities: [
      'Company Secretary & Compliance Officer (Listed Companies)',
      'Corporate Law & SEBI Regulatory Advisor',
      'Secretarial Auditor & Board Secretary',
      'Insolvency & Corporate Restructuring Consultant',
    ],
    salaryInfo: {
      entryLevel: 'INR 6.0 – 10.0 LPA (Qualified ACS)',
      midCareer: 'INR 14.0 – 35.0+ LPA',
    },
    higherEducationOptions: ['3-Year LLB (highly synergistic with CS)', 'MBA Corporate Finance'],
    relatedCourseSlugs: ['mec-ca', 'mec-cma', 'mec-bcom'],
    videoResources: MEC_VIDEOS,
  }),
  buildCourse({
    id: 'mec-banking-finance',
    slug: 'banking-and-finance-mec',
    category: 'MEC',
    title: 'Banking and Finance (B.Com B&I / BFSI & FinTech)',
    shortName: 'Banking & Finance',
    subtitle: 'Commercial banking, insurance underwriting, digital payments, and regulatory finance',
    description:
      'Specialized degree path covering retail & corporate banking, RBI regulatory frameworks, credit appraisal, insurance, and modern FinTech payment systems.',
    eligibility: '10+2 in MEC or Commerce (45–50% minimum aggregate).',
    eligibilityVerificationNote:
      'Verify university specialization titles (B.Com Banking & Insurance / BBI / BBA BFSI) and IBPS/RBI exam degree eligibility.',
    requiredSubjects: ['Economics', 'Commerce', 'Mathematics'],
    duration: '3 Years',
    entranceExams: ['CUET-UG', 'University Entrance / Merit', 'Post-UG: IBPS PO / SBI PO / RBI Grade B'],
    admissionProcess: [
      'Apply to recognized B.Com (B&I) or BBA (Banking & Finance) college',
      'Pair degree with NISM/IIBF certifications',
    ],
    topColleges: [
      { name: 'Narsee Monjee / Mithibai / HR College (BBI)', location: 'Mumbai, Maharashtra', type: 'Autonomous' },
      { name: 'Symbiosis School of Banking & Finance (PG) / SCMS', location: 'Pune, Maharashtra', type: 'Private / Deemed' },
      { name: 'Loyola College / MCC', location: 'Chennai, Tamil Nadu', type: 'Autonomous' },
    ],
    careerOpportunities: [
      'Probationary Officer (SBI / IBPS / Private Banks)',
      'Credit & Loan Underwriting Analyst',
      'RBI Grade B / NABARD Officer (via Competitive Exam)',
      'FinTech Product & Risk Specialist',
    ],
    salaryInfo: {
      entryLevel: 'INR 4.0 – 8.5 LPA',
      midCareer: 'INR 10.0 – 24.0 LPA',
    },
    higherEducationOptions: ['JAIIB / CAIIB (IIBF)', 'MBA Banking & Finance', 'FRM'],
    relatedCourseSlugs: ['mec-financial-management', 'mec-economics-finance', 'mec-bcom'],
    videoResources: MEC_VIDEOS,
  }),
  buildCourse({
    id: 'mec-business-analytics',
    slug: 'business-analytics-mec',
    category: 'MEC',
    title: 'Business Analytics (BBA / B.Sc Business Analytics)',
    shortName: 'Business Analytics',
    subtitle: 'Financial data modeling, SQL, Tableau/Power BI, forecasting, and strategy',
    featured: true,
    description:
      'Designed specifically for Commerce + Maths (MEC) minds—combining business strategy and financial accounting with statistical forecasting, SQL databases, Python analytics, and executive dashboards.',
    eligibility: '10+2 with Mathematics / Applied Mathematics (MEC qualifies cleanly; 50% minimum aggregate).',
    eligibilityVerificationNote:
      'Verify whether the university awards BBA Business Analytics or B.Sc Business Analytics and confirm Maths prerequisites.',
    requiredSubjects: ['Mathematics', 'Economics', 'Commerce'],
    duration: '3 Years (or 4 Years Honours)',
    entranceExams: ['NPAT', 'SET', 'Christ Entrance', 'CUET-UG'],
    admissionProcess: [
      'Apply to autonomous business schools offering Business Analytics UG specializations',
      'Clear quantitative & analytical aptitude test + interview',
    ],
    topColleges: [
      { name: 'NMIMS (BBA / B.Sc Finance & Analytics)', location: 'Mumbai / Bengaluru', type: 'Private / Deemed' },
      { name: 'Christ University (BBA Business Analytics)', location: 'Bengaluru, Karnataka', type: 'Private / Deemed' },
      { name: 'Loyola / St. Xavier’s Analytics Tracks', location: 'Chennai / Mumbai', type: 'Autonomous' },
    ],
    careerOpportunities: [
      'Business & Financial Data Analyst',
      'Management Consulting Associate',
      'Supply Chain & Pricing Analyst',
      'Product Analytics Specialist',
    ],
    salaryInfo: {
      entryLevel: 'INR 4.5 – 8.5 LPA',
      midCareer: 'INR 12.0 – 26.0 LPA',
    },
    higherEducationOptions: ['PGDBA (IIM-C / ISI / IIT-KGP)', 'MBA Business Analytics', 'MS Data Analytics'],
    relatedCourseSlugs: ['mec-bsc-statistics', 'mec-bca', 'mec-financial-management'],
    videoResources: MEC_VIDEOS,
  }),
  buildCourse({
    id: 'mec-economics-finance',
    slug: 'economics-and-finance-mec',
    category: 'MEC',
    title: 'Economics and Finance (B.Sc / BA Honours)',
    shortName: 'Economics & Finance',
    subtitle: 'Econometrics, asset pricing, international finance, and quantitative policy',
    description:
      'An elite quantitative fusion of rigorous economics and financial markets—preparing MEC students for global investment banks, economic consulting, and top postgraduate finance/economics schools.',
    eligibility: '10+2 with Mathematics (mandatory) and strong English/Economics scores (55%+ aggregate).',
    eligibilityVerificationNote:
      'Check Ashoka, NMIMS, Shiv Nadar, Christ, and University of Mumbai / GIPE entrance notices.',
    requiredSubjects: ['Mathematics (Mandatory)', 'Economics', 'Commerce'],
    duration: '3 to 4 Years (Honours)',
    entranceExams: ['NMIMS NPAT (B.Sc Economics/Finance)', 'Ashoka / SNU Entrance', 'CUET-UG'],
    admissionProcess: [
      'Apply for specialized B.Sc/BA Economics & Finance admissions',
      'Clear quantitative test and personal interview',
    ],
    topColleges: [
      { name: 'NMIMS Sarla Anil Modi School of Economics', location: 'Mumbai, Maharashtra', type: 'Private / Deemed' },
      { name: 'Ashoka University / Shiv Nadar University', location: 'Sonipat / Greater Noida', type: 'Private / Deemed' },
      { name: 'Gokhale Institute of Politics & Economics', location: 'Pune, Maharashtra', type: 'Private / Deemed' },
    ],
    careerOpportunities: [
      'Economic & Financial Consultant',
      'Investment Banking & Hedge Fund Analyst',
      'Quantitative Risk Specialist',
      'Central Bank / Policy Researcher',
    ],
    salaryInfo: {
      entryLevel: 'INR 5.5 – 11.0 LPA',
      midCareer: 'INR 14.0 – 34.0+ LPA',
    },
    higherEducationOptions: ['M.Sc Quantitative Economics (ISI / DSE)', 'CFA', 'MBA Finance'],
    relatedCourseSlugs: ['mec-ba-economics', 'mec-financial-management', 'mec-business-analytics'],
    videoResources: MEC_VIDEOS,
  }),
];
