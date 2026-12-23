// ─────────────────────────────────────────────────────────────
// PINE HILLS INAHS — Real institutional data
// Source of truth: https://pinehills.edu.pk (extracted 2025)
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: "Pine Hills",
  fullName: "Pine Hills Institute of Nursing & Allied Health Sciences",
  shortName: "INAHS",
  city: "Abbottabad",
  tagline: "Care Begins With Knowledge.",
  founded: "2021",
  affiliated: "Khyber Medical University (KMU)",
  phone1: "0992-390409",
  phone2: "+92 340 599 9665",
  email: "pinehillsahs@gmail.com",
  address: "Pine Hills Kalapul Murree Rd, Abbottabad, 22010",
  hours: "Monday to Saturday 08:00 AM to 03:00 PM · Sunday off",
  website: "www.pinehills.edu.pk",
  mapsUrl: "https://maps.app.goo.gl/KjxYgvezZYhyYxAZ8",
  socials: {
    facebook: "https://facebook.com/PineHillsINAHS",
    linkedin: "https://www.linkedin.com/company/phinahs",
    instagram: "https://www.instagram.com/pinehillsinahs",
  },
  studentPortal: "https://pinehills.edu.pk/student-login",
  staffPortal: "https://pinehills.edu.pk/staff-login",
  qecKmu: "https://pinehills.edu.pk/qec-kmu",
  applyOnline: "https://pinehills.edu.pk/apply-online",
} as const;

export interface ProgramData {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  category: "NURSING" | "ALLIED HEALTH";
  department: "nursing" | "allied-health";
  degreeType: "Degree" | "Diploma";
  duration: string;
  durationYears: number;
  overview: string;
  heroImage: string;
  cardImage: string;
  eligibility: string[];
  qualification: string;
  minMarks?: number;
  ageRange?: string;
  genderNote?: string;
  careers: string[];
  whyChoose: string[];
  highlights: { label: string; value: string }[];
  totalFee?: number;
  feeSummary: { label: string; value: string }[];
  sortOrder: number;
}

export const PROGRAMS: ProgramData[] = [
  {
    slug: "bs-nursing",
    index: "01",
    title: "BS Nursing (Generic)",
    shortTitle: "BS Nursing",
    category: "NURSING",
    department: "nursing",
    degreeType: "Degree",
    duration: "4 Years · 8 Semesters",
    durationYears: 4,
    overview:
      "The Bachelor of Science in Nursing (BSN) is a comprehensive 4-year degree program aimed at developing professional nurses who can deliver safe, high-quality healthcare services. The curriculum covers anatomy, physiology, pharmacology, medical-surgical nursing, pediatrics, gynecology, and community health nursing.",
    heroImage: "/images/site/nurses.jpg",
    cardImage: "/images/site/nursing-prog.jpg",
    eligibility: [
      "F.Sc (Pre-Medical) or equivalent with 50% marks minimum having studied Biology.",
      "Age Limit: 14–35 years.",
      "Gender Ratio: Open merit.",
    ],
    qualification: "F.Sc (Pre-Medical)",
    minMarks: 50,
    ageRange: "14–35",
    careers: [
      "Registered Nurse in hospitals (local & international)",
      "Public health nurse in government & private sectors",
      "Nursing educator or researcher",
      "Opportunities abroad in UK, USA, Saudi Arabia, UAE, and Europe",
    ],
    whyChoose: [
      "High demand in Pakistan & internationally",
      "Secure and well-paid career",
      "Gateway to higher studies (MS Nursing, PhD)",
    ],
    highlights: [
      { label: "Duration", value: "4 Years" },
      { label: "Semesters", value: "8" },
      { label: "Clinical Rotations", value: "Mandatory" },
      { label: "Merit", value: "Open" },
    ],
    totalFee: 1083500,
    feeSummary: [
      { label: "Admission Fee", value: "PKR 80,000" },
      { label: "Tuition (8 Semesters)", value: "PKR 840,000" },
      { label: "Clinical Training", value: "PKR 60,000" },
      { label: "Complete Program", value: "PKR 1,083,500" },
    ],
    sortOrder: 1,
  },
  {
    slug: "post-rn-bsn",
    index: "02",
    title: "Post RN BSN",
    shortTitle: "Post RN BSN",
    category: "NURSING",
    department: "nursing",
    degreeType: "Degree",
    duration: "2 Years · 4 Semesters",
    durationYears: 2,
    overview:
      "This program is specifically designed for registered nurses who already hold a diploma in nursing. It helps them upgrade their qualifications to a bachelor's degree, enhancing their career growth and opportunities.",
    heroImage: "/images/site/nursing-dept.jpg",
    cardImage: "/images/site/nursing-dept.jpg",
    eligibility: [
      "Matric with Science (Biology, Chemistry & Physics as compulsory subjects) OR Matric Arts as per HEC Notification No.8 (61)/A&A/2018/HEC/5998 dt. 06.04.2018.",
      "Diploma in Nursing.",
      "Diploma in Midwifery (any Post Basic Specialty for males in lieu of midwifery).",
    ],
    qualification: "RN Diploma",
    careers: [
      "Nursing Supervisor / Manager",
      "Educator in nursing colleges",
      "Advanced nursing roles in hospitals",
      "Migration opportunities for senior positions abroad",
    ],
    whyChoose: [
      "Career advancement",
      "Recognition as a professional nurse",
      "Pathway to leadership roles",
    ],
    highlights: [
      { label: "Duration", value: "2 Years" },
      { label: "Semesters", value: "4" },
      { label: "Designed For", value: "Registered Nurses" },
      { label: "Upgrade", value: "Diploma → Degree" },
    ],
    totalFee: 318500,
    feeSummary: [
      { label: "Admission Fee", value: "PKR 50,000" },
      { label: "Tuition (4 Semesters)", value: "PKR 240,000" },
      { label: "Exam & Registration", value: "PKR 13,500" },
      { label: "Complete Program", value: "PKR 318,500" },
    ],
    sortOrder: 2,
  },
  {
    slug: "cna",
    index: "03",
    title: "Certified Nursing Assistant (CNA)",
    shortTitle: "CNA",
    category: "NURSING",
    department: "nursing",
    degreeType: "Diploma",
    duration: "1 Year",
    durationYears: 1,
    overview:
      "A short diploma program designed to train students in basic nursing and patient care techniques. CNAs play a critical role in assisting nurses and doctors in hospitals and clinics. Formerly this course was titled Licensed Practical Nurse (LPN).",
    heroImage: "/images/site/college-nursing.jpg",
    cardImage: "/images/site/college-nursing.jpg",
    eligibility: [
      "FSc (Pre-Medical) with 45% marks minimum (Physics, Chemistry & Biology as compulsory subjects).",
      "Matric (Science) with 45% marks minimum (Physics, Chemistry & Biology as compulsory subjects).",
      "Matric (Arts) with 50% marks, FA with 50% Marks.",
      "Age Limit: 14–35 years.",
    ],
    qualification: "Matric / F.Sc",
    minMarks: 45,
    ageRange: "14–35",
    genderNote: "This course is for females only.",
    careers: [
      "Assistant nurse in hospitals",
      "Caregiver in clinics, private homes, and rehabilitation centers",
      "Employment opportunities abroad (Middle East, Europe, USA)",
    ],
    whyChoose: [
      "Quick entry into the healthcare field",
      "Affordable and short duration",
      "High demand in Pakistan & abroad",
    ],
    highlights: [
      { label: "Duration", value: "1 Year" },
      { label: "Tuition", value: "PKR 6,000 / month" },
      { label: "Admission", value: "PKR 20,000" },
      { label: "Eligibility", value: "45% Marks" },
    ],
    feeSummary: [
      { label: "Admission Fee", value: "PKR 20,000" },
      { label: "Monthly Tuition", value: "PKR 6,000" },
      { label: "Exam Fee", value: "At Nursing Board Rate" },
    ],
    sortOrder: 3,
  },
  {
    slug: "lhv",
    index: "04",
    title: "Lady Health Visitor (LHV)",
    shortTitle: "LHV",
    category: "NURSING",
    department: "nursing",
    degreeType: "Diploma",
    duration: "2 Years",
    durationYears: 2,
    overview:
      "The LHV program focuses on training female health workers to provide essential maternal and child healthcare services, especially in rural and underserved areas.",
    heroImage: "/images/site/allied-health.jpg",
    cardImage: "/images/site/allied-health.jpg",
    eligibility: [
      "FSc (Pre-Medical) with 45% marks minimum (Physics, Chemistry & Biology as compulsory subjects).",
      "Matric (Science) with 45% marks minimum (Physics, Chemistry & Biology as compulsory subjects).",
      "Age Limit: 14–35 years.",
    ],
    qualification: "Matric / F.Sc",
    minMarks: 45,
    ageRange: "14–35",
    genderNote: "This course is for females only.",
    careers: [
      "Maternal & child healthcare centers",
      "Government and private hospitals",
      "Community health projects (NGOs, UN, WHO)",
      "Opportunities abroad for female health professionals",
    ],
    whyChoose: [
      "High demand in Pakistan's healthcare sector",
      "Plays a crucial role in reducing maternal and infant mortality",
      "Government job opportunities",
    ],
    highlights: [
      { label: "Duration", value: "2 Years" },
      { label: "Focus", value: "Maternal & Child Health" },
      { label: "Tuition", value: "PKR 6,000 / month" },
      { label: "Eligibility", value: "45% Marks" },
    ],
    feeSummary: [
      { label: "Admission Fee", value: "PKR 20,000" },
      { label: "Monthly Tuition", value: "PKR 6,000" },
      { label: "Exam Fee", value: "At Nursing Board Rate" },
    ],
    sortOrder: 4,
  },
  {
    slug: "bs-radiology-technology",
    index: "05",
    title: "BS Radiology Technology",
    shortTitle: "Radiology Technology",
    category: "ALLIED HEALTH",
    department: "allied-health",
    degreeType: "Degree",
    duration: "4 Years · 8 Semesters",
    durationYears: 4,
    overview:
      "The Bachelor of Science in Radiology Technology (BSRT) is a 4-year professional degree program that prepares students to become skilled radiologic technologists. The curriculum includes radiographic imaging, diagnostic imaging, radiation physics, CT, MRI, ultrasound, and interventional radiology.",
    heroImage: "/images/site/radiology.jpg",
    cardImage: "/images/site/radiology.jpg",
    eligibility: [
      "FSc Pre-Medical (50% marks or above).",
      "Age: 17–35 years.",
    ],
    qualification: "F.Sc (Pre-Medical)",
    minMarks: 50,
    ageRange: "17–35",
    careers: [
      "Radiologic Technologist in hospitals and diagnostic centers",
      "MRI, CT, and Ultrasound Technologist",
      "Research and teaching positions in medical institutions",
      "Opportunities abroad in UK, USA, UAE, Saudi Arabia, and Europe",
    ],
    whyChoose: [
      "High demand in healthcare industry",
      "Advanced diagnostic role in patient care",
      "Strong career growth and international opportunities",
    ],
    highlights: [
      { label: "Duration", value: "4 Years" },
      { label: "Modalities", value: "CT · MRI · Ultrasound" },
      { label: "Clinical Training", value: "Hospital-based" },
      { label: "Eligibility", value: "50% Marks" },
    ],
    totalFee: 564500,
    feeSummary: [
      { label: "Admission Fee", value: "PKR 30,000" },
      { label: "Tuition (8 Semesters)", value: "PKR 400,000" },
      { label: "Security (Refundable)", value: "PKR 20,000" },
      { label: "Complete Program", value: "PKR 564,500" },
    ],
    sortOrder: 5,
  },
  {
    slug: "bs-anesthesia-technology",
    index: "06",
    title: "BS Anesthesia Technology",
    shortTitle: "Anesthesia Technology",
    category: "ALLIED HEALTH",
    department: "allied-health",
    degreeType: "Degree",
    duration: "4 Years · 8 Semesters",
    durationYears: 4,
    overview:
      "The Bachelor of Science in Anesthesia Technology is a 4-year degree program aimed at preparing anesthesia technologists to support anesthesiologists in surgical and critical care procedures. The curriculum includes anesthesia techniques, pharmacology, physiology, ICU care, and patient monitoring.",
    heroImage: "/images/site/anesthesia.jpg",
    cardImage: "/images/site/anesthesia.jpg",
    eligibility: [
      "FSc Pre-Medical (50% marks or above).",
      "Age: 17–35 years.",
    ],
    qualification: "F.Sc (Pre-Medical)",
    minMarks: 50,
    ageRange: "17–35",
    careers: [
      "Anesthesia Technologist in hospitals and surgical units",
      "ICU and Emergency care support specialist",
      "Teaching and training roles in medical institutions",
      "Career opportunities abroad (UK, USA, Saudi Arabia, UAE, and Europe)",
    ],
    whyChoose: [
      "High demand in surgical and emergency care",
      "Stable and respected healthcare profession",
      "Career growth with opportunities for specialization",
    ],
    highlights: [
      { label: "Duration", value: "4 Years" },
      { label: "Rotations", value: "Surgery & ICU" },
      { label: "Focus", value: "Patient Monitoring" },
      { label: "Eligibility", value: "50% Marks" },
    ],
    totalFee: 564500,
    feeSummary: [
      { label: "Admission Fee", value: "PKR 30,000" },
      { label: "Tuition (8 Semesters)", value: "PKR 400,000" },
      { label: "Security (Refundable)", value: "PKR 20,000" },
      { label: "Complete Program", value: "PKR 564,500" },
    ],
    sortOrder: 6,
  },
  {
    slug: "bs-surgical-technology",
    index: "07",
    title: "BS Surgical Technology",
    shortTitle: "Surgical Technology",
    category: "ALLIED HEALTH",
    department: "allied-health",
    degreeType: "Degree",
    duration: "4 Years · 8 Semesters",
    durationYears: 4,
    overview:
      "The Bachelor of Science in Surgical Technology is a 4-year program that trains students to assist surgeons during operations and ensure safe surgical procedures. The curriculum covers anatomy, surgical procedures, sterilization, anesthesia support, and operating room management.",
    heroImage: "/images/site/surgical.jpg",
    cardImage: "/images/site/surgical.jpg",
    eligibility: [
      "FSc Pre-Medical (50% marks or above).",
      "Age: 17–35 years.",
    ],
    qualification: "F.Sc (Pre-Medical)",
    minMarks: 50,
    ageRange: "17–35",
    careers: [
      "Surgical Technologist in hospitals and surgical centers",
      "Operation Theatre Technician",
      "Roles in private and government healthcare institutions",
      "International demand in Middle East, USA, and Europe",
    ],
    whyChoose: [
      "Critical role in life-saving surgeries",
      "Hands-on practical profession",
      "High employability in healthcare sector",
    ],
    highlights: [
      { label: "Duration", value: "4 Years" },
      { label: "Training", value: "Operating Theatre" },
      { label: "Focus", value: "Surgical Procedures" },
      { label: "Eligibility", value: "50% Marks" },
    ],
    totalFee: 564500,
    feeSummary: [
      { label: "Admission Fee", value: "PKR 30,000" },
      { label: "Tuition (8 Semesters)", value: "PKR 400,000" },
      { label: "Security (Refundable)", value: "PKR 20,000" },
      { label: "Complete Program", value: "PKR 564,500" },
    ],
    sortOrder: 7,
  },
  {
    slug: "b-pharmacy",
    index: "08",
    title: "B-Pharmacy (Diploma)",
    shortTitle: "B-Pharmacy",
    category: "ALLIED HEALTH",
    department: "allied-health",
    degreeType: "Diploma",
    duration: "2 Years Diploma",
    durationYears: 2,
    overview:
      "The Bachelor of Pharmacy (B Pharmacy) is a professional degree program designed to prepare students as qualified pharmacists who play a vital role in the healthcare system. The curriculum includes subjects such as pharmacology, pharmaceutics, medicinal chemistry, pharmacognosy, and clinical pharmacy training.",
    heroImage: "/images/site/pharmacy.jpg",
    cardImage: "/images/site/pharmacy.jpg",
    eligibility: [
      "FSc Pre-Medical (60% marks or above).",
      "Age: 17–35 years.",
    ],
    qualification: "F.Sc (Pre-Medical)",
    minMarks: 60,
    ageRange: "17–35",
    careers: [
      "Licensed Pharmacist in hospitals, retail, and community pharmacies",
      "Jobs in pharmaceutical companies (production, quality control, marketing, research)",
      "Clinical Pharmacist roles in healthcare institutions",
      "International career opportunities (UK, USA, Canada, Gulf countries)",
    ],
    whyChoose: [
      "High demand in Pakistan and abroad",
      "Respected and secure profession in healthcare",
      "Strong foundation for advanced studies (MPhil, PhD in Pharmacy)",
    ],
    highlights: [
      { label: "Duration", value: "2 Years" },
      { label: "Training", value: "Hospital & Community Pharmacy" },
      { label: "Eligibility", value: "60% Marks" },
      { label: "Pathway", value: "MPhil · PhD" },
    ],
    feeSummary: [
      { label: "Admission Fee", value: "PKR 20,000" },
      { label: "1st Year Tuition", value: "PKR 60,000" },
      { label: "2nd Year Tuition", value: "PKR 60,000" },
      { label: "Examination", value: "Pharmacy Council Rate" },
    ],
    sortOrder: 8,
  },
];

export function getProgram(slug: string) {
  return PROGRAMS.find((p) => p.slug === slug);
}

// ─── Leadership (real people from pinehills.edu.pk/about-us) ───
export const LEADERSHIP = [
  {
    name: "Mr. Mushtaq Ahmed Ghani",
    role: "Founder",
    photo: "/images/site/founder.jpg",
    excerpt:
      "With over four decades of experience in the field of education, it gives me immense pride to introduce Pine Hills Institute of Nursing and Allied Health Sciences as a center of excellence for nursing and healthcare education.",
    message:
      "With over four decades of experience in the field of education, it gives me immense pride to introduce Pine Hills Institute of Nursing and Allied Health Sciences as a center of excellence for nursing and healthcare education. Throughout my 40 years in this noble profession, I have learned that true education goes beyond classrooms—it nurtures character, compassion, and commitment.\n\nThe establishment of this college is a reflection of my lifelong dream to create an institution that not only imparts knowledge but also instills professional ethics, discipline, and a deep sense of responsibility toward humanity.\n\nAt Pine Hills Institute of Nursing and Allied Health Sciences we strive to provide our students with modern facilities, dedicated faculty, and extensive clinical exposure, ensuring they emerge as confident, skilled, and empathetic nursing professionals.\n\nI warmly welcome all aspiring students to be part of this journey and to carry forward the legacy of service, care, and excellence.",
  },
  {
    name: "Mrs. Farzana Mushtaq",
    role: "Chief Executive Officer",
    photo: "/images/site/ceo.jpg",
    excerpt:
      "With 36 years of experience in the field of education, I feel truly honored to lead Pine Hills Institute of Nursing and Allied Health Sciences, an institution devoted to excellence in nursing education and professional growth.",
    message:
      "With 36 years of experience in the field of education, I feel truly honored to lead Pine Hills Institute of Nursing and Allied Health Sciences, an institution devoted to excellence in nursing education and professional growth. My vision has always been to create a platform where knowledge, skill, and compassion come together to prepare future leaders in healthcare.\n\nAt Pine Hills Institute of Nursing and Allied Health Sciences, we are committed to providing state-of-the-art facilities, highly qualified faculty, and strong clinical training. Our goal is to ensure that our students not only achieve academic success but also embody the values of empathy, integrity, and service.\n\nI firmly believe that every student who joins us will find the right guidance, encouragement, and opportunities to build a rewarding career in nursing and paramedical sciences. I warmly welcome you to be a part of our mission and to contribute to a healthier and brighter future for society.",
  },
  {
    name: "Mr. Harmain Ghani",
    role: "Executive Director",
    photo: "/images/site/director.jpg",
    excerpt:
      "It gives me immense pleasure to welcome you to Pine Hills Institute of Nursing and Allied Health Sciences, a center of excellence in nursing and allied health sciences. Our vision is to provide an education that blends knowledge, skill, and compassion.",
    message:
      "It gives me immense pleasure to welcome you to Pine Hills Institute of Nursing and Allied Health Sciences, a center of excellence in nursing and allied health sciences. Our vision is to provide an education that blends knowledge, skill, and compassion to prepare healthcare professionals who can serve humanity with dedication and integrity.\n\nAt Pine Hills Institute of Nursing and Allied Health Sciences we are committed to creating a supportive learning environment enriched with modern facilities, experienced faculty, well-equipped laboratories, and strong clinical affiliations. These resources ensure that our students receive not only academic knowledge but also the practical training and ethical values needed to thrive in today's healthcare system.\n\nWe believe that every student has the ability to make a meaningful difference in the lives of others. I warmly invite you to join us in this noble journey of learning, growth, and service to humanity.",
  },
];

// ─── Board of Governors (real) ───
export const BOGS = [
  { name: "Mr. Mushtaq Ahmed Ghani", designation: "(Chief Executive)", role: "Chairman" },
  { name: "Chairman, HERA KP", designation: "", role: "Member" },
  { name: "Registrar Khyber Medical University", designation: "", role: "Member" },
  { name: "Dr. Kiran Ghani", designation: "(Managing Director)", role: "Member" },
  { name: "Dr. Wassef", designation: "(Neurosurgeon Jinnah Hospital Abbottabad)", role: "Member" },
  { name: "Dr. Shaheena Jamil", designation: "(CEO Frontier Hospital Abbottabad)", role: "Member" },
  { name: "Dr. Faisal Khanzada", designation: "(DHO, Mansehra)", role: "Member" },
];

// ─── QEC Staff (real) ───
export const QEC_STAFF = [
  { name: "Mussarat Shaheen", role: "Director QEC" },
  { name: "Dr. Iqra Zubair", role: "QEC Officer" },
  { name: "Asim Nawaz", role: "Focal Person" },
  { name: "Shamraiz Khan", role: "Senior Member" },
  { name: "Mubashir Hassan", role: "Secretary / Member" },
  { name: "Nouman", role: "Naib Qasid" },
  { name: "Sabeel", role: "Naib Qasid" },
];

// ─── Stats (real) ───
export const STATS = [
  { value: "2021", label: "Founded", prefix: "", suffix: "", note: "A new vision for healthcare education" },
  { value: "KMU", label: "Affiliated", prefix: "", suffix: "", note: "Khyber Medical University" },
  { value: "04", label: "Nursing Pathways", prefix: "", suffix: "+", note: "BSN · Post RN · CNA · LHV" },
  { value: "08", label: "Healthcare Disciplines", prefix: "", suffix: "+", note: "Nursing & Allied Health" },
];

// ─── Why Pine Hills (real) ───
export const WHY_PINE_HILLS = [
  {
    title: "KMU Affiliated & Recognized",
    description:
      "We are officially affiliated with Khyber Medical University, ensuring credibility, recognition, and career opportunities for our graduates.",
    icon: "badge",
  },
  {
    title: "Experienced Faculty",
    description:
      "Our team of qualified and dedicated instructors provide personalized attention and mentorship to every student.",
    icon: "users",
  },
  {
    title: "Hands-on Clinical Training",
    description:
      "With strong hospital affiliations such as Ayub Medical Complex, DHQ, and IDC, students gain practical exposure in real healthcare settings to develop professional confidence.",
    icon: "stethoscope",
  },
  {
    title: "Modern Campus & Facilities",
    description:
      "State-of-the-art labs, digital classrooms, and library resources create an ideal learning environment.",
    icon: "building",
  },
  {
    title: "Proven Student Success",
    description:
      "Our graduates consistently achieve top results across KPK, proving the quality of education we deliver.",
    icon: "award",
  },
];

// ─── Clinical partners (real) ───
export const CLINICAL_PARTNERS = [
  "Ayub Medical Complex",
  "DHQ Hospital",
  "IDC",
];

// ─── News (real articles from pinehills.edu.pk) ───
export const NEWS = [
  {
    slug: "role-of-modern-technology-in-healthcare-education",
    title: "The Role of Modern Technology in Healthcare Education",
    excerpt:
      "Healthcare education has changed dramatically over the last two decades. Technology is no longer just a tool; it is the backbone of healthcare education.",
    category: "Insight",
    date: "2025-08-15",
    readMinutes: 6,
    cover: "/images/site/clinic.png",
    content: [
      { type: "p", text: "Healthcare education has changed dramatically over the last two decades. In the past, students relied mainly on textbooks, lectures, and in-person training. Today, with modern technology, students can learn faster, practice more effectively, and access resources from anywhere in the world. Technology is no longer just a tool; it is the backbone of healthcare education." },
      { type: "h2", text: "The Digital Transformation in Learning" },
      { type: "p", text: "One of the most noticeable shifts in healthcare education is the move towards digital platforms. Online learning management systems (LMS) allow students to access lectures, assignments, and research articles from any location. This flexibility helps students balance academics with internships, jobs, or family responsibilities." },
      { type: "p", text: "Additionally, digital libraries and e-books have replaced the need for heavy medical textbooks. With just a few clicks, students can access up-to-date information, clinical research, and even case studies from global sources." },
      { type: "h2", text: "Virtual Simulations and Practical Training" },
      { type: "p", text: "Healthcare requires hands-on practice, and modern technology makes this possible through virtual simulations. Tools such as VR (Virtual Reality) and AR (Augmented Reality) allow students to practice surgeries, patient interactions, and diagnosis in a safe environment." },
      { type: "p", text: "For example, a medical student can use VR to simulate a heart surgery before ever entering an operating room. These tools reduce the chances of mistakes during real procedures and help build confidence." },
      { type: "h2", text: "Telemedicine and Remote Learning" },
      { type: "p", text: "The rise of telemedicine has also influenced education. Students are now trained to handle virtual consultations, remote diagnosis, and online patient interactions. This skill is especially important in rural areas where physical access to doctors may be limited." },
      { type: "p", text: "Remote learning platforms like Zoom, Google Meet, and Microsoft Teams allow students to attend lectures from international professors without leaving their country. This exposure makes them more adaptable and better prepared for global healthcare challenges." },
      { type: "h2", text: "Artificial Intelligence in Education" },
      { type: "p", text: "AI is revolutionizing the healthcare field, not only in hospitals but also in classrooms. AI-based tools can personalize learning for students, analyze their strengths and weaknesses, and provide instant feedback." },
      { type: "p", text: "For instance, AI-driven anatomy apps can guide students step by step while studying the human body, offering interactive 3D models." },
      { type: "h2", text: "The Future of Healthcare Education" },
      { type: "p", text: "Technology will continue to shape the future of healthcare. With advancements like robotics, AI-driven diagnosis, and wearable health monitors, students must stay updated and adaptable. Future healthcare professionals will need to be tech-savvy as well as medically knowledgeable." },
      { type: "h2", text: "Conclusion" },
      { type: "p", text: "Modern technology has transformed healthcare education into an interactive, flexible, and innovative journey. By embracing digital tools, virtual simulations, and AI, students are better prepared to save lives and improve patient care. Technology is not replacing traditional learning; it is enhancing it, making healthcare education more accessible and effective for everyone." },
    ],
  },
  {
    slug: "growing-scope-of-nursing-in-pakistan-and-beyond",
    title: "The Growing Scope of Nursing in Pakistan and Beyond",
    excerpt:
      "Healthcare is the backbone of every nation, and within it, nursing stands as one of the most respected and essential professions.",
    category: "Career Guide",
    date: "2025-08-10",
    readMinutes: 7,
    cover: "/images/site/nurses.jpg",
    content: [
      { type: "p", text: "Healthcare is the backbone of every nation, and within it, nursing stands as one of the most respected and essential professions. Across Pakistan and around the world, the demand for skilled, compassionate nurses continues to grow faster than almost any other career in healthcare." },
      { type: "h2", text: "Nursing in Pakistan: A Profession on the Rise" },
      { type: "p", text: "Pakistan's healthcare system faces a significant shortage of qualified nurses. With a growing population and expanding healthcare infrastructure, hospitals and clinics across the country urgently need trained nursing professionals. This demand translates into strong job security, competitive salaries, and rapid career progression for qualified graduates." },
      { type: "h2", text: "Global Opportunities" },
      { type: "p", text: "Pakistani nurses are increasingly in demand internationally — in the United Kingdom, United States, Saudi Arabia, UAE, and across Europe. Nursing qualifications recognized by the Pakistan Nursing Council open pathways to international licensure and migration, making it one of the most practical routes to a global career." },
      { type: "h2", text: "Diverse Career Pathways" },
      { type: "p", text: "Modern nursing offers far more than hospital wards. Graduates can specialize in areas such as pediatric nursing, community health, emergency care, surgical nursing, and nurse education. Advanced degrees like Post RN BSN, MS Nursing, and PhD open doors to leadership, research, and academic roles." },
      { type: "h2", text: "Why Choose Nursing" },
      { type: "p", text: "Nursing combines scientific knowledge with human compassion. It offers the rare satisfaction of directly improving and saving lives every single day. For students who want a respected, secure, and meaningful career, nursing remains one of the best choices in healthcare today." },
    ],
  },
];

// ─── Admission steps (real) ───
export const ADMISSION_STEPS = [
  {
    step: "01",
    title: "Obtain Prospectus & Application Form",
    description:
      "Visit our admission office or download the admission form from our website. Prospectus contains detailed program information, fee structure, and guidelines.",
  },
  {
    step: "02",
    title: "Fill Out Application Form",
    description:
      "Complete the admission form with accurate personal and educational details. Attach all required documents (attested copies).",
  },
  {
    step: "03",
    title: "Submit Application",
    description:
      "Submit your application along with the admission processing fee (non-refundable) at the admission office before the deadline.",
  },
  {
    step: "04",
    title: "Entry Test / Interview (If Applicable)",
    description:
      "Applicants for certain programs may be required to appear in an entry test or interview.",
  },
  {
    step: "05",
    title: "Merit List & Admission Confirmation",
    description:
      "Shortlisted candidates will be notified through the merit list. Final admission confirmation will be granted after fee submission.",
  },
];

export const REQUIRED_DOCUMENTS = [
  "CNIC / Form-B",
  "Matric & Intermediate Certificates",
  "Domicile Certificate",
  "Passport Size Photographs",
  "Any other relevant documents (as per program requirement)",
];

// ─── Admission schedule (real) ───
export const ADMISSION_SCHEDULE = {
  spring: {
    title: "Spring Intake",
    items: [
      { label: "Admission Opening", value: "January" },
      { label: "Last Date to Apply", value: "End of February" },
      { label: "Classes Start", value: "March" },
    ],
  },
  fall: {
    title: "Fall Intake",
    items: [
      { label: "Admission Opening", value: "July" },
      { label: "Last Date to Apply", value: "End of August" },
      { label: "Classes Start", value: "September" },
    ],
  },
  notes: [
    "Admission forms must be submitted before the deadline.",
    "Late applications will not be entertained.",
    "Merit lists will be displayed on the notice board and website.",
  ],
};

// ─── Fee structures (real, from pinehills.edu.pk/admissions/fee-structure) ───
export interface FeeRow {
  particular: string;
  values: string[]; // per semester
  total: string;
}

export const FEE_STRUCTURES: Record<string, { title: string; semesters: string[]; rows: FeeRow[]; grandTotal: string; note?: string }> = {
  "bs-nursing": {
    title: "BS Nursing (Generic)",
    semesters: ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th"],
    rows: [
      { particular: "Admission Fee", values: ["80,000", "—", "—", "—", "—", "—", "—", "—"], total: "80,000" },
      { particular: "Tuition Fee", values: ["90,000", "90,000", "100,000", "100,000", "110,000", "110,000", "120,000", "120,000"], total: "840,000" },
      { particular: "KMU Registration Fee (One Time)", values: ["4,500", "—", "—", "—", "—", "—", "—", "—"], total: "4,500" },
      { particular: "PNC Registration Fee (One Time)", values: ["1,000", "—", "—", "—", "—", "—", "—", "—"], total: "1,000" },
      { particular: "Affiliation Retention Fee (Actual KMU Notified Fee)", values: ["7,500", "—", "7,500", "—", "7,500", "—", "7,500", "—"], total: "30,000" },
      { particular: "Mid-Term Exam Fee", values: ["3,000", "3,000", "3,000", "3,000", "3,000", "3,000", "3,000", "3,000"], total: "24,000" },
      { particular: "Semester Exam Fee", values: ["At Actual KMU Notified Fee Rate", "—", "—", "—", "—", "—", "—", "—"], total: "—" },
      { particular: "Clinical Training Fee", values: ["—", "10,000", "10,000", "10,000", "10,000", "10,000", "10,000", "—"], total: "60,000" },
      { particular: "Miscellaneous", values: ["6,000", "4,000", "4,000", "4,000", "4,000", "4,000", "4,000", "4,000"], total: "34,000" },
      { particular: "Convocation Charges", values: ["—", "—", "—", "—", "—", "—", "—", "10,000"], total: "10,000" },
    ],
    grandTotal: "1,083,500",
  },
  "bs-anesthesia-technology": {
    title: "BS Anesthesia, BS Radiology & BS Surgical Technology",
    semesters: ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th"],
    rows: [
      { particular: "Admission Fee", values: ["30,000", "—", "—", "—", "—", "—", "—", "—"], total: "30,000" },
      { particular: "Tuition Fee", values: ["50,000", "50,000", "50,000", "50,000", "50,000", "50,000", "50,000", "50,000"], total: "400,000" },
      { particular: "Registration Fee (One Time)", values: ["4,500", "—", "—", "—", "—", "—", "—", "—"], total: "4,500" },
      { particular: "Affiliation Retention Fee (Actual KMU Notified Fee)", values: ["7,500", "—", "7,500", "—", "7,500", "—", "7,500", "—"], total: "30,000" },
      { particular: "Mid-Term Exam Fee", values: ["3,000", "3,000", "3,000", "3,000", "3,000", "3,000", "3,000", "3,000"], total: "24,000" },
      { particular: "Semester Exam Fee", values: ["At Actual KMU Notified Fee Rate", "—", "—", "—", "—", "—", "—", "—"], total: "—" },
      { particular: "Clinical Training Fee", values: ["—", "—", "—", "—", "4,000", "4,000", "4,000", "—"], total: "12,000" },
      { particular: "Miscellaneous", values: ["6,000", "4,000", "4,000", "4,000", "4,000", "4,000", "4,000", "4,000"], total: "34,000" },
      { particular: "Convocation Charges", values: ["—", "—", "—", "—", "—", "—", "—", "10,000"], total: "10,000" },
      { particular: "Security (Refundable)", values: ["20,000", "—", "—", "—", "—", "—", "—", "—"], total: "20,000" },
    ],
    grandTotal: "564,500",
  },
  "post-rn-bsn": {
    title: "Post RN BSN",
    semesters: ["1st", "2nd", "3rd", "4th"],
    rows: [
      { particular: "Admission Fee", values: ["50,000", "—", "—", "—"], total: "50,000" },
      { particular: "Tuition Fee", values: ["60,000", "60,000", "60,000", "60,000"], total: "200,000" },
      { particular: "KMU Registration Fee (One Time)", values: ["4,500", "—", "—", "—"], total: "4,500" },
      { particular: "PNC Registration Fee (One Time)", values: ["1,000", "—", "—", "—"], total: "1,000" },
      { particular: "Mid-Term Exam Fee", values: ["2,000", "2,000", "2,000", "2,000"], total: "8,000" },
      { particular: "Semester Exam Fee", values: ["At Actual KMU Notified Fee Rate", "—", "—", "—"], total: "—" },
      { particular: "Affiliation Retention Fee (Actual KMU Notified Fee)", values: ["—", "7,500", "—", "7,500"], total: "15,000" },
    ],
    grandTotal: "318,500",
  },
  "b-pharmacy": {
    title: "Category B Pharmacy (2 Years Diploma)",
    semesters: [],
    rows: [
      { particular: "Admission Fee", values: [], total: "20,000" },
      { particular: "1st Year Tuition Fee", values: [], total: "60,000" },
      { particular: "2nd Year Tuition Fee", values: [], total: "60,000" },
      { particular: "Examination Fee", values: [], total: "At Actual Pharmacy Council Notified Fee" },
    ],
    grandTotal: "—",
  },
  "cna": {
    title: "Certified Nursing Assistant (CNA)",
    semesters: [],
    rows: [
      { particular: "Admission Fee", values: [], total: "20,000" },
      { particular: "Monthly Tuition Fee", values: [], total: "6,000" },
      { particular: "Exam Fee", values: [], total: "At Actual Nursing Board Notified Fee" },
      { particular: "Registration Fee", values: [], total: "At Actual PNC Notified Fee" },
    ],
    grandTotal: "—",
  },
  "lhv": {
    title: "Lady Health Visitor (LHV)",
    semesters: [],
    rows: [
      { particular: "Admission Fee", values: [], total: "20,000" },
      { particular: "Monthly Tuition Fee", values: [], total: "6,000" },
      { particular: "Exam Fee", values: [], total: "At Actual Nursing Board Notified Fee" },
      { particular: "Registration Fee", values: [], total: "At Actual PNC Notified Fee" },
    ],
    grandTotal: "—",
  },
};

// Fee structure applies to these slugs (anesthesia table covers 3 programs)
export const FEE_TABLE_COVERAGE: Record<string, string> = {
  "bs-nursing": "bs-nursing",
  "bs-radiology-technology": "bs-anesthesia-technology",
  "bs-anesthesia-technology": "bs-anesthesia-technology",
  "bs-surgical-technology": "bs-anesthesia-technology",
  "post-rn-bsn": "post-rn-bsn",
  "b-pharmacy": "b-pharmacy",
  cna: "cna",
  lhv: "lhv",
};

// ─── Campus life (real content) ───
export const CAMPUS_SECTIONS = [
  {
    title: "Dress Code",
    description: "Our dress code ensures professionalism and equality among students.",
    items: [
      "Students must wear the prescribed uniform during academic hours",
      "Lab coats are mandatory during lab and clinical sessions",
      "Formal attire is encouraged for special events and presentations",
    ],
    image: "/images/site/criteria.jpg",
  },
  {
    title: "Hostel Facilities",
    description:
      "Our hostels provide a safe, comfortable, and supportive environment for students who live away from home.",
    items: [
      "Separate hostels for boys and girls",
      "24/7 security and supervision",
      "Clean and hygienic dining facilities",
      "Wi-Fi access and study areas",
      "Common rooms for social interaction and recreation",
    ],
    image: "/images/site/campus-main.jpg",
  },
  {
    title: "Library",
    description: "The library is the hub of knowledge on campus.",
    items: [
      "A wide collection of textbooks, reference books, and research materials",
      "Access to digital resources and e-journals",
      "Spacious reading halls with a quiet study environment",
      "Extended hours during exam seasons",
    ],
    image: "/images/site/library-real.jpg",
  },
  {
    title: "Labs & Practical Training",
    description: "We provide hands-on learning opportunities through modern labs and facilities.",
    items: [
      "Fully equipped science, computer, and medical labs",
      "Practical sessions to enhance theoretical knowledge",
      "Guidance from expert lab instructors",
      "Emphasis on safety and best practices",
    ],
    image: "/images/site/campus-library.jpg",
  },
  {
    title: "Campus Environment",
    description: "A green, peaceful campus designed for focused learning.",
    items: [
      "Green and peaceful surroundings for a healthy atmosphere",
      "Sports and extracurricular activities to promote student engagement",
      "Support services including counseling and academic guidance",
      "Events, seminars, and workshops for overall growth",
    ],
    image: "/images/site/leadership-3.webp",
  },
];


// ─── Support / Opportunities (real) ───
export const OPPORTUNITIES = [
  {
    title: "Scholarships",
    description: "Scholarships available for deserving undergraduate and graduate students.",
    icon: "award",
  },
  {
    title: "Best Academics",
    description: "Qualified faculty dedicated to training future healthcare professionals.",
    icon: "book",
  },
  {
    title: "Latest Technology",
    description: "Advanced health technology integrated into bachelor programs.",
    icon: "cpu",
  },
];

// ─── QEC content (real) ───
export const QEC_CONTENT = {
  about:
    "Quality Enhancement Cell of Pine Hills Institute of Nursing & Allied Health Sciences was established in 2024 under the umbrella of Quality Assurance Agency of Khyber Medical University, Peshawar and Higher Education Commission. The basic aim of the Quality Enhancement Cell is to improve the standard of education bringing it in line with the standards set for Quality Education. The responsibility of QEC is to assess and evaluate the academic policies, programs and give recommendations accordingly for any improvements if required.",
  vision:
    "To ensure high standards of education in the field of Nursing and Paramedics sciences, at undergraduate levels, through an effective, consistent and innovative setup of quality enhancement mechanism, at Pine Hills Institute of Nursing & Allied Health Sciences.",
  mission:
    "To enhance, promote and sustain the quality of educational programs to the highest standards through effective policies, based on informed decisions, continuous monitoring and controlling measures.",
  objectives: [
    "Implementing the \u201csystem of self assessment\u201d laid down by Higher Education Commission",
    "Effective use of Quality Assurance processes for the assessment of the performance of the faculty, quality / relevance of the courses / programs offered.",
    "To set standards in terms of knowledge, skills and attributes a student develops on completing a specific program.",
    "Enhancing the standardization of examination system by introducing innovative, reliable and transparent mechanisms in theory as well as practical assessments, pivoted around Task Oriented Assessment of Clinical Skills (TOACS), Objective Structured Clinical Examination (OSCE) and Objective Structured Practical Examination (OSPE) through concerted efforts at the national Level.",
  ],
  functions: [
    "The Quality Enhancement Cell (QEC) is to be headed by a Director reporting directly to Managing Director.",
    "QEC is responsible for promoting the quality and standards of the award of degrees are enhanced and safeguarded.",
    "QEC is responsible for the review of quality standards and the quality of teaching and learning in each subject area.",
    "QEC is responsible to develop qualifications framework by setting out the attributes and abilities that can be expected from the holder of a qualification, i.e. Bachelors.",
    "QEC is responsible to develop program specifications. These are standard set of information clarifying what knowledge, understanding, skills and other attributes a student will have developed on successfully completing a specific program.",
    "QEC is responsible to develop quality assurance processes and methods of evaluation to affirm that the quality of provision and the standard of awards are being maintained and to foster curriculum, subject and staff development, together with research and other scholarly activities.",
  ],
  surveyProformas: [
    "Teacher Evaluation Form",
    "Course Evaluation Form",
    "Faculty Survey Form",
    "Faculty Resume",
    "Faculty Course Review Report",
    "Research Student Progress Report Review Form",
    "Alumni Form",
    "Employer Survey Form",
  ],
};

// ─── Mission & Vision (real) ───
export const MISSION =
  "To empower the next generation of healthcare professionals with quality education, hands-on training, and holistic development, enabling them to meet the dynamic challenges of the medical and healthcare industry.";
export const VISION =
  "To be recognized as a center of excellence in nursing and allied health sciences across Pakistan, producing graduates who are not only competent but also compassionate in serving humanity.";

export const ABOUT_INTRO =
  "Welcome to Pine Hills Institute of Nursing and Allied Health Sciences (INAHS) Abbottabad, a premier institution dedicated to excellence in nursing and allied health education. Established with a vision to nurture compassionate caregivers and skilled healthcare professionals, INAHS is committed to bridging the gap between theory and practice in the ever-evolving medical world.";

export const ABOUT_BODY =
  "At INAHS, we believe that healthcare is not just a profession but a noble mission to serve humanity. Our programs are designed to instill clinical expertise, ethical values, leadership qualities, and research-driven knowledge that prepare students for both national and international healthcare opportunities.";

export const WHY_CHOOSE_INAHS = [
  { title: "Comprehensive Programs", description: "From BS Nursing and LHV Diploma to Radiology, Surgical Technology, Anesthesia, and Pharmacy, INAHS offers diverse programs tailored for modern healthcare needs." },
  { title: "Experienced Faculty", description: "Learn from highly qualified instructors with real-world clinical expertise." },
  { title: "Modern Facilities", description: "Well-equipped laboratories, skill labs, and digital classrooms for an advanced learning experience." },
  { title: "Clinical Training", description: "Partnerships with reputable hospitals for hands-on clinical rotations and internships." },
  { title: "Student-Centered Approach", description: "Small class sizes, personalized mentorship, and career guidance." },
  { title: "Focus on Values", description: "Along with technical knowledge, we emphasize empathy, professionalism, and ethical responsibility." },
];

export const CAREER_SUBJECTS = ["Biology", "Maths", "Chemistry", "Islamiyat", "Urdu"];

export const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/academics", label: "Academics" },
  { href: "/admissions", label: "Admissions" },
  { href: "/campus", label: "Campus Life" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
];
