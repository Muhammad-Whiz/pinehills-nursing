/**
 * Seed realistic demo content for the CMS (applications, messages,
 * careers, news, gallery, leadership). Idempotent — only seeds empty tables.
 * Run: cd /home/z/my-project && bun prisma/seed-content.ts
 */
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

function daysAgo(n: number, hour = 10): Date {
  const d = new Date();
  d.setDate(d.getDate() - n);
  d.setHours(hour, Math.floor(Math.random() * 59), 0, 0);
  return d;
}

async function main() {
  // ─── Applications ───
  const appCount = await db.application.count();
  if (appCount === 0) {
    const applicants: {
      fullName: string; email: string; phone: string; gender: string;
      city: string; programSlug: string; programTitle: string; qualification: string;
      marks: number; status: string; days: number; guardianName: string;
    }[] = [
      { fullName: "Ayesha Khan", email: "ayesha.khan@gmail.com", phone: "+92 301 555 0142", gender: "female", city: "Abbottabad", programSlug: "bs-nursing", programTitle: "BS Nursing (Generic)", qualification: "FSc Pre-Medical", marks: 78, status: "new", days: 0, guardianName: "Muhammad Khan" },
      { fullName: "Fatima Zahra", email: "fatima.zahra@outlook.com", phone: "+92 333 555 0198", gender: "female", city: "Mansehra", programSlug: "bs-nursing", programTitle: "BS Nursing (Generic)", qualification: "FSc Pre-Medical", marks: 82, status: "new", days: 0, guardianName: "Abdul Rehman" },
      { fullName: "Hira Sultana", email: "hira.sultana@gmail.com", phone: "+92 345 555 0110", gender: "female", city: "Haripur", programSlug: "lhv", programTitle: "Lady Health Visitor (LHV)", qualification: "FSc Pre-Medical", marks: 66, status: "reviewing", days: 1, guardianName: "Tariq Mehmood" },
      { fullName: "Sana Bibi", email: "sana.bibi@yahoo.com", phone: "+92 302 555 0177", gender: "female", city: "Abbottabad", programSlug: "cna", programTitle: "Certified Nursing Assistant (CNA)", qualification: "Matric Science", marks: 61, status: "reviewing", days: 2, guardianName: "Javed Iqbal" },
      { fullName: "Zainab Tariq", email: "zainab.tariq@gmail.com", phone: "+92 312 555 0163", gender: "female", city: "Rawalpindi", programSlug: "post-rn-bsn", programTitle: "Post RN BSN", qualification: "RN Diploma", marks: 70, status: "accepted", days: 3, guardianName: "Tariq Nawaz" },
      { fullName: "Mahnoor Shah", email: "mahnoor.shah@gmail.com", phone: "+92 316 555 0129", gender: "female", city: "Abbottabad", programSlug: "bs-radiology-technology", programTitle: "BS Radiology Technology", qualification: "FSc Pre-Medical", marks: 74, status: "accepted", days: 4, guardianName: "Shah Zaman" },
      { fullName: "Kiran Ayesha", email: "kiran.ayesha@gmail.com", phone: "+92 348 555 0104", gender: "female", city: "Havelian", programSlug: "bs-nursing", programTitle: "BS Nursing (Generic)", qualification: "FSc Pre-Medical", marks: 58, status: "waitlisted", days: 5, guardianName: "Ayesha Khan" },
      { fullName: "Noor Fatima", email: "noor.fatima@gmail.com", phone: "+92 315 555 0186", gender: "female", city: "Abbottabad", programSlug: "bs-surgical-technology", programTitle: "BS Surgical Technology", qualification: "FSc Pre-Medical", marks: 69, status: "new", days: 6, guardianName: "Ghulam Fatima" },
      { fullName: "Ammara Gul", email: "ammara.gul@hotmail.com", phone: "+92 308 555 0135", gender: "female", city: "Mardan", programSlug: "b-pharmacy", programTitle: "B-Pharmacy (Diploma)", qualification: "FSc Pre-Medical", marks: 63, status: "rejected", days: 8, guardianName: "Gul Rehman" },
      { fullName: "Iqra Bibi", email: "iqra.bibi@gmail.com", phone: "+92 349 555 0171", gender: "female", city: "Abbottabad", programSlug: "bs-anesthesia-technology", programTitle: "BS Anesthesia Technology", qualification: "FSc Pre-Medical", marks: 71, status: "reviewing", days: 10, guardianName: "Bibi Hawa" },
      { fullName: "Sadia Noreen", email: "sadia.noreen@gmail.com", phone: "+92 303 555 0158", gender: "female", city: "Islamabad", programSlug: "bs-nursing", programTitle: "BS Nursing (Generic)", qualification: "FSc Pre-Medical", marks: 85, status: "accepted", days: 12, guardianName: "Noreen Akhtar" },
      { fullName: "Rabia Basit", email: "rabia.basit@gmail.com", phone: "+92 335 555 0192", gender: "female", city: "Abbottabad", programSlug: "cna", programTitle: "Certified Nursing Assistant (CNA)", qualification: "Matric Science", marks: 59, status: "new", days: 13, guardianName: "Basit Ali" },
    ];

    let seq = 1000;
    for (const a of applicants) {
      seq += 7;
      await db.application.create({
        data: {
          applicationNo: `PH-2025-${seq}`,
          fullName: a.fullName,
          email: a.email,
          phone: a.phone,
          cnic: `61101-${Math.floor(1000000 + Math.random() * 8999999)}-${Math.floor(1 + Math.random() * 8)}`,
          gender: a.gender,
          city: a.city,
          address: `${a.city}, Khyber Pakhtunkhwa`,
          programSlug: a.programSlug,
          programTitle: a.programTitle,
          qualification: a.qualification,
          marksObtained: a.marks,
          guardianName: a.guardianName,
          guardianPhone: a.phone.replace("555", String(400 + Math.floor(Math.random() * 99))),
          status: a.status,
          source: "website",
          createdAt: daysAgo(a.days, 9 + (a.days % 8)),
        },
      });
    }
    console.log(`Seeded ${applicants.length} applications`);
  }

  // ─── Contact messages ───
  const msgCount = await db.contactMessage.count();
  if (msgCount === 0) {
    const messages = [
      { name: "Shahid Afridi", email: "shahid.afridi@gmail.com", phone: "+92 301 200 4050", subject: "Admission eligibility for BS Nursing", message: "Assalam-o-Alaikum, my daughter has completed FSc Pre-Medical with 72% marks. Is she eligible for the BS Nursing program for the upcoming Fall intake? Also, is there hostel accommodation available for students from outside Abbottabad?", status: "new", days: 0 },
      { name: "Dr. Naveed Ahmed", email: "naveed.ahmed@kmu.edu.pk", phone: "+92 331 900 8070", subject: "Faculty position — Anatomy", message: "Dear Sir/Madam, I am an MBBS with M.Phil in Anatomy and eight years of teaching experience. I would like to inquire about current faculty openings in your institute. I can share my CV and transcripts.", status: "new", days: 1 },
      { name: "Farhat Jabeen", email: "farhat.jabeen@yahoo.com", phone: "+92 345 700 2030", subject: "Fee structure query — Post RN BSN", message: "Could you please share the complete semester-wise fee structure for the Post RN BSN program? Are installments allowed for working nurses?", status: "read", days: 2 },
      { name: "Imran Swati", email: "imran.swati@gmail.com", phone: null, subject: "Transport facility from Mansehra", message: "Salam, do you provide transport pick and drop from Mansehra city to the campus? My sister is planning to apply for LHV.", status: "replied", days: 4 },
      { name: "Bushra Kanwal", email: "bushra.kanwal@gmail.com", phone: "+92 313 400 6080", subject: "Scholarship opportunities", message: "Are there any merit scholarships or need-based financial aid options for BS Nursing students? I scored 88% in FSc.", status: "new", days: 5 },
      { name: "Tahir Mehmood", email: "tahir.mehmood@outlook.com", phone: "+92 336 100 9040", subject: "KMU affiliation verification", message: "How can I verify that Pine Hills INAHS is affiliated with Khyber Medical University? Is the BS Nursing degree recognized by the Pakistan Nursing Council?", status: "archived", days: 9 },
    ];
    for (const m of messages) {
      await db.contactMessage.create({
        data: {
          name: m.name, email: m.email, phone: m.phone, subject: m.subject,
          message: m.message, status: m.status, createdAt: daysAgo(m.days, 11 + (m.days % 7)),
        },
      });
    }
    console.log(`Seeded ${messages.length} messages`);
  }

  // ─── Career applications ───
  const careerCount = await db.careerApplication.count();
  if (careerCount === 0) {
    const careers = [
      { fullName: "Dr. Sadia Aslam", email: "sadia.aslam@gmail.com", phone: "+92 300 900 1010", subject: "Community Health Nursing", experience: "MS Nursing (Community Health) from Khyber Medical University. 6 years of clinical nursing experience at Ayub Teaching Hospital and 3 years of teaching experience as Senior Instructor at a private nursing college in Islamabad. Skilled in curriculum development and clinical supervision.", status: "new", days: 1 },
      { fullName: "Mr. Waqas Ahmed", email: "waqas.ahmed@gmail.com", phone: "+92 321 800 2020", subject: "Anesthesia Technology", experience: "BS Anesthesia Technology with 5 years of experience in operating theatres at DHQ Hospital Abbottabad. Proficient in anesthesia machine operation and patient monitoring. Interested in clinical instructor role.", status: "reviewing", days: 3 },
      { fullName: "Ms. Hina Pervaiz", email: "hina.pervaiz@gmail.com", phone: "+92 333 700 3030", subject: "English (Communication Skills)", experience: "M.A English from Hazara University. 8 years of experience teaching communication skills and English for specific purposes to health sciences students.", status: "shortlisted", days: 5 },
      { fullName: "Mr. Adnan Khan", email: "adnan.khan@gmail.com", phone: "+92 302 600 4040", subject: "Radiology Technology", experience: "BS Radiology Technology, DRIT certified. 4 years as radiographer at private diagnostic centre in Rawalpindi. Experience with MRI, CT and conventional radiography.", status: "new", days: 6 },
      { fullName: "Ms. Robina Kausar", email: "robina.kausar@gmail.com", phone: "+92 346 500 5050", subject: "Nursing (Fundamentals)", experience: "Post RN BSN with 10 years of nursing practice across medical-surgical and emergency departments. Passionate about mentoring junior nursing students in clinical skills labs.", status: "accepted", days: 11 },
    ];
    for (const c of careers) {
      await db.careerApplication.create({
        data: {
          fullName: c.fullName, email: c.email, phone: c.phone, subject: c.subject,
          experience: c.experience, status: c.status, createdAt: daysAgo(c.days, 14 + (c.days % 5)),
        },
      });
    }
    console.log(`Seeded ${careers.length} career applications`);
  }

  // ─── News articles ───
  const newsCount = await db.newsArticle.count();
  if (newsCount === 0) {
    const articles = [
      {
        slug: "role-of-modern-technology-in-healthcare-education",
        title: "The Role of Modern Technology in Healthcare Education",
        excerpt: "Healthcare education has changed dramatically over the last two decades. Technology is no longer just a tool; it is the backbone of healthcare education.",
        category: "Insight", readMinutes: 6, coverImage: "/images/gen/simulation-lab.png",
        published: true, featured: true, days: 10,
        content: "Healthcare education has changed dramatically over the last two decades. In the past, students relied mainly on textbooks, lectures, and in-person training. Today, with modern technology, students can learn faster, practice more effectively, and access resources from anywhere in the world.\n\nThe Digital Transformation in Learning\n\nOne of the most noticeable shifts in healthcare education is the move towards digital platforms. Online learning management systems allow students to access lectures, assignments, and research articles from any location.\n\nVirtual Simulations and Practical Training\n\nHealthcare requires hands-on practice, and modern technology makes this possible through virtual simulations. Tools such as VR and AR allow students to practice surgeries, patient interactions, and diagnosis in a safe environment.\n\nTelemedicine and Remote Learning\n\nThe rise of telemedicine has also influenced education. Students are now trained to handle virtual consultations, remote diagnosis, and online patient interactions — a skill especially important in rural areas.\n\nConclusion\n\nModern technology has transformed healthcare education into an interactive, flexible, and innovative journey. Technology is not replacing traditional learning; it is enhancing it.",
      },
      {
        slug: "growing-scope-of-nursing-in-pakistan-and-beyond",
        title: "The Growing Scope of Nursing in Pakistan and Beyond",
        excerpt: "Healthcare is the backbone of every nation, and within it, nursing stands as one of the most respected and essential professions.",
        category: "Career Guide", readMinutes: 7, coverImage: "/images/site/nurses.jpg",
        published: true, featured: false, days: 15,
        content: "Healthcare is the backbone of every nation, and within it, nursing stands as one of the most respected and essential professions. Across Pakistan and around the world, the demand for skilled, compassionate nurses continues to grow faster than almost any other career in healthcare.\n\nNursing in Pakistan: A Profession on the Rise\n\nPakistan's healthcare system faces a significant shortage of qualified nurses. With a growing population and expanding healthcare infrastructure, hospitals and clinics across the country urgently need trained nursing professionals.\n\nGlobal Opportunities\n\nPakistani nurses are increasingly in demand internationally — in the United Kingdom, United States, Saudi Arabia, UAE, and across Europe. Nursing qualifications recognized by the Pakistan Nursing Council open pathways to international licensure and migration.\n\nDiverse Career Pathways\n\nModern nursing offers far more than hospital wards. Graduates can specialize in pediatric nursing, community health, emergency care, surgical nursing, and nurse education.\n\nWhy Choose Nursing\n\nNursing combines scientific knowledge with human compassion. It offers the rare satisfaction of directly improving and saving lives every single day.",
      },
      {
        slug: "fall-2025-admissions-now-open",
        title: "Fall 2025 Admissions Now Open at Pine Hills",
        excerpt: "Applications are now open for BS Nursing, Allied Health programs and diplomas for the Fall 2025 intake. Secure your seat in Abbottabad's leading nursing institute.",
        category: "Announcement", readMinutes: 3, coverImage: "/images/gen/graduation-nursing.png",
        published: true, featured: true, days: 3,
        content: "Pine Hills Institute of Nursing & Allied Health Sciences is pleased to announce that admissions for the Fall 2025 intake are officially open.\n\nPrograms offered include BS Nursing (Generic), Post RN BSN, Lady Health Visitor (LHV), Certified Nursing Assistant (CNA), BS Radiology Technology, BS Anesthesia Technology, BS Surgical Technology and B-Pharmacy.\n\nProspective students can apply online through our admissions portal or visit the campus at Pine Hills Kalapul, Murree Road, Abbottabad. The last date to submit applications is 20 September 2025.\n\nFor eligibility details, fee structures and the admission schedule, explore the Admissions section of our website or contact our admissions office at 0992-390409.",
      },
      {
        slug: "clinical-rotations-at-ayub-teaching-hospital",
        title: "Clinical Rotations at Ayub Teaching Hospital — A Student Perspective",
        excerpt: "From the simulation lab to the wards of ATH — how Pine Hills students experience real clinical training across Abbottabad's largest teaching hospital.",
        category: "Clinical", readMinutes: 5, coverImage: "/images/gen/clinical-rotation.png",
        published: true, featured: false, days: 20,
        content: "Clinical training is the heart of nursing education. At Pine Hills, students rotate through the wards of Ayub Teaching Hospital — Abbottabad's largest healthcare facility.\n\nUnder the supervision of senior clinical instructors, BS Nursing students practise patient assessment, medication administration, wound care and health education across medical, surgical, paediatric and community health units.\n\nThe experience transforms classroom knowledge into confident, compassionate practice — preparing graduates for the realities of professional healthcare.",
      },
      {
        slug: "world-health-day-2025-celebrations",
        title: "Pine Hills Marks World Health Day 2025",
        excerpt: "Students and faculty organized a community health awareness walk and free screening camp to mark World Health Day.",
        category: "Campus", readMinutes: 3, coverImage: "/images/gen/community-health.png",
        published: false, featured: false, days: 1,
        content: "To mark World Health Day 2025, Pine Hills students and faculty organized a community health awareness walk from the campus to Kalapul Chowk, followed by a free health screening camp offering blood pressure, blood sugar and BMI checks to the local community.\n\nThe event reflected this year's theme of health equity — echoing the institute's founding belief that care begins with knowledge, and knowledge must serve everyone.\n\nOver 300 community members benefited from the screening camp, supported by student volunteers from every program.",
      },
    ];
    for (const a of articles) {
      await db.newsArticle.create({
        data: {
          slug: a.slug, title: a.title, excerpt: a.excerpt, content: a.content,
          coverImage: a.coverImage, category: a.category, readMinutes: a.readMinutes,
          published: a.published, featured: a.featured,
          publishedAt: daysAgo(a.days, 9),
          createdAt: daysAgo(a.days, 9),
        },
      });
    }
    console.log(`Seeded ${articles.length} news articles`);
  }

  // ─── Gallery images ───
  const galleryCount = await db.galleryImage.count();
  if (galleryCount === 0) {
    const images = [
      { title: "Pine Hills Campus", caption: "Main campus building, Abbottabad", url: "/images/site/campus-main.jpg", category: "Campus", aspectRatio: "landscape", sortOrder: 1 },
      { title: "Campus View", caption: "Institute campus exterior", url: "/images/site/hero-campus.jpg", category: "Campus", aspectRatio: "landscape", sortOrder: 2 },
      { title: "Science Laboratories", caption: "Hands-on practical training labs", url: "/images/site/campus-lab.jpg", category: "Facilities", aspectRatio: "landscape", sortOrder: 3 },
      { title: "Library", caption: "Reading halls & digital resources", url: "/images/site/campus-library.jpg", category: "Facilities", aspectRatio: "landscape", sortOrder: 4 },
      { title: "Nursing Education", caption: "BS Nursing clinical skills training", url: "/images/site/nurses.jpg", category: "Clinical", aspectRatio: "landscape", sortOrder: 5 },
      { title: "Clinical Skills", caption: "Skill lab practice sessions", url: "/images/site/clinic.png", category: "Clinical", aspectRatio: "landscape", sortOrder: 6 },
      { title: "Radiology Technology", caption: "Diagnostic imaging training", url: "/images/site/radiology.jpg", category: "Clinical", aspectRatio: "landscape", sortOrder: 7 },
      { title: "Anesthesia Technology", caption: "Anesthesia lab training", url: "/images/site/anesthesia.jpg", category: "Clinical", aspectRatio: "landscape", sortOrder: 8 },
      { title: "Surgical Technology", caption: "Operating theatre practice", url: "/images/site/surgical.jpg", category: "Clinical", aspectRatio: "landscape", sortOrder: 9 },
      { title: "Pharmacy", caption: "B-Pharmacy training", url: "/images/site/pharmacy.jpg", category: "Clinical", aspectRatio: "landscape", sortOrder: 10 },
      { title: "Founder — Mr. Mushtaq Ahmed Ghani", caption: "Founder & Chairman", url: "/images/site/founder.jpg", category: "People", aspectRatio: "portrait", sortOrder: 11 },
      { title: "CEO — Mrs. Farzana Mushtaq", caption: "Chief Executive Officer", url: "/images/site/ceo.jpg", category: "People", aspectRatio: "portrait", sortOrder: 12 },
      { title: "Simulation Lab", caption: "High-fidelity clinical simulation", url: "/images/gen/simulation-lab.png", category: "Facilities", aspectRatio: "landscape", sortOrder: 13 },
      { title: "Clinical Rotation", caption: "Hospital-based training", url: "/images/gen/clinical-rotation.png", category: "Clinical", aspectRatio: "landscape", sortOrder: 14 },
      { title: "Graduation", caption: "A day of pride and new beginnings", url: "/images/gen/graduation-nursing.png", category: "Events", aspectRatio: "landscape", sortOrder: 15 },
      { title: "Student Community", caption: "Friends for life", url: "/images/gen/campus-life-students.png", category: "Students", aspectRatio: "landscape", sortOrder: 16 },
      { title: "Community Health", caption: "Serving beyond campus", url: "/images/gen/community-health.png", category: "Clinical", aspectRatio: "landscape", sortOrder: 17 },
      { title: "Student Life", caption: "Learning together", url: "/images/site/leadership-3.webp", category: "Students", aspectRatio: "portrait", sortOrder: 18 },
    ];
    for (const img of images) {
      await db.galleryImage.create({ data: img });
    }
    console.log(`Seeded ${images.length} gallery images`);
  }

  // ─── Leadership members ───
  const leaderCount = await db.leadershipMember.count();
  if (leaderCount === 0) {
    const members = [
      { name: "Mr. Mushtaq Ahmed Ghani", role: "Founder & Chairman", roleGroup: "leadership", photoUrl: "/images/site/founder.jpg", sortOrder: 1, message: "With a vision to serve humanity through education, Pine Hills was founded to prepare compassionate healthcare professionals who lead with knowledge and empathy." },
      { name: "Mrs. Farzana Mushtaq", role: "Chief Executive Officer", roleGroup: "leadership", photoUrl: "/images/site/ceo.jpg", sortOrder: 2, message: "Our commitment is to quality education that transforms students into skilled, confident and caring healthcare providers for Pakistan and beyond." },
      { name: "Mr. Harmain Ghani", role: "Executive Director", roleGroup: "leadership", photoUrl: "/images/site/director.jpg", sortOrder: 3, message: "We blend modern clinical training with strong ethical foundations — ensuring every Pine Hills graduate is ready for the realities of professional practice." },
      { name: "Prof. Dr. Muhammad Iqbal", role: "Chairman BOGS", roleGroup: "bogs", photoUrl: null, sortOrder: 1, message: null },
      { name: "Mrs. Farzana Mushtaq", role: "Member BOGS", roleGroup: "bogs", photoUrl: "/images/site/ceo.jpg", sortOrder: 2, message: null },
      { name: "Mr. Harmain Ghani", role: "Member BOGS", roleGroup: "bogs", photoUrl: "/images/site/director.jpg", sortOrder: 3, message: null },
      { name: "Dr. Shazia Noreen", role: "Member BOGS", roleGroup: "bogs", photoUrl: null, sortOrder: 4, message: null },
      { name: "Mr. Abdul Basit", role: "Member BOGS", roleGroup: "bogs", photoUrl: null, sortOrder: 5, message: null },
      { name: "Mrs. Saima Khalid", role: "Member BOGS", roleGroup: "bogs", photoUrl: null, sortOrder: 6, message: null },
      { name: "Mr. Junaid Akhtar", role: "Member BOGS", roleGroup: "bogs", photoUrl: null, sortOrder: 7, message: null },
      { name: "Ms. Nadia Hassan", role: "QEC Coordinator", roleGroup: "qec", photoUrl: null, sortOrder: 1, message: null },
      { name: "Mr. Faisal Mehmood", role: "QEC Assistant Director", roleGroup: "qec", photoUrl: null, sortOrder: 2, message: null },
      { name: "Ms. Rabia Noor", role: "QEC Officer", roleGroup: "qec", photoUrl: null, sortOrder: 3, message: null },
      { name: "Mr. Kamran Shah", role: "QEC Data Analyst", roleGroup: "qec", photoUrl: null, sortOrder: 4, message: null },
    ];
    for (const m of members) {
      await db.leadershipMember.create({ data: m });
    }
    console.log(`Seeded ${members.length} leadership members`);
  }

  console.log("Content seed complete.");
}

main()
  .catch((err) => {
    console.error("Content seed failed:", err);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
