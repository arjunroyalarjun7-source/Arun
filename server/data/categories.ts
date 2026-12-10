import type { CategoryMeta, CourseCategory } from '../../shared/types.ts';

export const CATEGORY_IMAGES: Record<CourseCategory, string> = {
  BIPC: '/src/assets/images/course_bipc_medical_1796920187412.jpg',
  MPC: '/src/assets/images/course_mpc_engineering_1796920187515.jpg',
  POLYTECHNIC: '/src/assets/images/course_polytechnic_workshop_1796920187392.jpg',
  HEC: '/src/assets/images/course_hec_law_media_1796920188294.jpg',
  MEC: '/src/assets/images/course_commerce_finance_1796920188746.jpg',
  CEC: '/src/assets/images/hero_campus_students_1796920185396.jpg',
};

export const CATEGORY_META: Record<CourseCategory, CategoryMeta> = {
  BIPC: {
    id: 'BIPC',
    code: 'BiPC',
    name: 'BiPC',
    fullName: 'Biology, Physics & Chemistry',
    subjects: 'Botany · Zoology · Physics · Chemistry',
    tagline: 'Medicine, Allied Health, Pharmacy, Biotechnology & Life Sciences',
    description:
      'Designed for students aiming for clinical medicine, dental surgery, pharmacology, physiotherapy, veterinary medicine, agriculture, and frontier biotechnology research.',
    coverImage: CATEGORY_IMAGES.BIPC,
    accentColor: 'blue',
    keyPathways: ['MBBS & BDS', 'Pharmacy & Clinical Research', 'Nursing & Allied Health', 'Biotechnology & Agriculture'],
    regulatoryAdvisory:
      'Admissions to MBBS, BDS, B.Sc Nursing, and allied clinical seats are governed by NMC, DCI, INC, PCI, VCI, and ICAR notifications. Always verify current NEET-UG / state EAPCET cutoffs and subject minimums.',
  },
  MPC: {
    id: 'MPC',
    code: 'MPC',
    name: 'MPC',
    fullName: 'Mathematics, Physics & Chemistry',
    subjects: 'Mathematics · Physics · Chemistry',
    tagline: 'Engineering, Architecture, Computing, Data Science & Merchant Navy',
    description:
      'Opens pathways across core and emerging engineering branches, architecture, computer applications, quantitative sciences, artificial intelligence, cyber security, and maritime careers.',
    coverImage: CATEGORY_IMAGES.MPC,
    accentColor: 'blue',
    keyPathways: ['B.Tech / B.E Engineering', 'B.Arch Architecture', 'AI, Data Science & CS', 'Merchant Navy & Pure Sciences'],
    regulatoryAdvisory:
      'Engineering and Architecture admissions follow AICTE, COA (NATA), NTA (JEE Main/Advanced), and DG Shipping norms. Note that B.Sc Agriculture eligibility for MPC students varies by state university and ICAR guidelines.',
  },
  POLYTECHNIC: {
    id: 'POLYTECHNIC',
    code: 'Polytechnic',
    name: 'Polytechnic',
    fullName: 'Diploma in Engineering & Technology',
    subjects: 'Applied Engineering · Practical Workshops · Technical Labs',
    tagline: 'Lateral Entry Engineering, Core Specializations, PSU & Skill Pathways',
    description:
      'Built for Polytechnic diploma holders transitioning directly into 2nd-year B.Tech/B.E via Lateral Entry (ECET/LEET/JELET), technical government jobs, or specialized advanced diplomas.',
    coverImage: CATEGORY_IMAGES.POLYTECHNIC,
    accentColor: 'blue',
    keyPathways: ['B.Tech / B.E Lateral Entry', 'Core & AI Specializations', 'SSC JE / RRB JE / PSUs', 'Higher Diploma & NATS'],
    regulatoryAdvisory:
      'IMPORTANT: Lateral entry eligibility, percentage cutoffs, branch-change permissions, and entrance rules depend strictly on the state (TS ECET, AP ECET, JELET, LEET, etc.), university, and official AICTE/state admission notification.',
  },
  HEC: {
    id: 'HEC',
    code: 'HEC',
    name: 'HEC',
    fullName: 'History, Economics & Civics',
    subjects: 'History · Economics · Political Science / Civics',
    tagline: 'Law, Civil Services, Governance, Journalism, Social Work & Humanities',
    description:
      'Empowers students with analytical depth in constitutional law, public policy, governance, diplomacy, media communication, social impact, and civil services preparation.',
    coverImage: CATEGORY_IMAGES.HEC,
    accentColor: 'blue',
    keyPathways: ['5-Year Integrated BA LLB', 'UPSC & State Civil Services', 'Journalism & Mass Media', 'Public Policy & Diplomacy'],
    regulatoryAdvisory:
      'Law programs follow Bar Council of India (BCI) and CLAT/AILET rules. Teaching pathways require NCTE-approved Integrated BA-B.Ed or graduation followed by 2-year B.Ed; verify CUET-UG and state university subject rules.',
  },
  MEC: {
    id: 'MEC',
    code: 'MEC',
    name: 'MEC',
    fullName: 'Mathematics, Economics & Commerce',
    subjects: 'Mathematics · Economics · Commerce & Accountancy',
    tagline: 'Chartered Accountancy, Finance, Analytics, Management & Quantitative Commerce',
    description:
      'Combines quantitative mathematics with economic theory and commerce—unlocking Chartered Accountancy, CMA, CS, Financial Management, Business Analytics, Economics, and Quantitative IT.',
    coverImage: CATEGORY_IMAGES.MEC,
    accentColor: 'blue',
    keyPathways: ['CA, CMA & CS', 'B.Com & BBA Finance', 'Business Analytics & Economics', 'BCA & Statistics (Subject to Rules)'],
    regulatoryAdvisory:
      'Professional tracks are regulated by ICAI (CA), ICMAI (CMA), and ICSI (CS). Note that BCA and B.Sc Statistics admissions for MEC students are subject to individual university Mathematics/Science eligibility notifications.',
  },
  CEC: {
    id: 'CEC',
    code: 'CEC',
    name: 'CEC',
    fullName: 'Civics, Economics & Commerce',
    subjects: 'Civics · Economics · Commerce & Accountancy',
    tagline: 'Commerce, Corporate Law, Management, Public Administration & Media',
    description:
      'Bridges commerce and civic governance—guiding students into B.Com, BBA, Integrated Law (BA LLB), Company Secretary, CMA, CA, Journalism, Social Work, and Public Administration.',
    coverImage: CATEGORY_IMAGES.CEC,
    accentColor: 'blue',
    keyPathways: ['B.Com & BBA Management', 'CS, CMA & CA Pathways', 'Integrated BA LLB Law', 'Public Admin & Journalism'],
    regulatoryAdvisory:
      'CA Foundation (ICAI), CMA (ICMAI), and CS (ICSI CSEET) accept Class 12 Commerce/Arts students subject to current registration rules. Some Economics Honours programs require Class 12 Mathematics—verify CUET/university notifications.',
  },
};
