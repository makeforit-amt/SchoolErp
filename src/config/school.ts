export const schoolConfig = {
  name: "Vidyalaya Public School",
  shortName: "VPS",
  motto: "Knowledge · Character · Excellence",
  affiliation: "Affiliated to CBSE · Affiliation No. 1234567",
  academicYear: "2025-26",
  admissionStatus: "Admissions Open for 2026-27",
  address: {
    line1: "123 Education Avenue",
    city: "Karaikal",
    state: "Puducherry",
    pincode: "609602",
    country: "India",
  },
  phone: "+91 4368 220 000",
  altPhone: "+91 98765 43210",
  email: "info@vidyalaya.edu.in",
  admissionsEmail: "admissions@vidyalaya.edu.in",
  workingHours: "Mon – Sat · 8:30 AM – 4:30 PM",
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
    linkedin: "https://linkedin.com",
  },
  mapEmbed:
    "https://www.openstreetmap.org/export/embed.html?bbox=79.83%2C10.91%2C79.87%2C10.94&layer=mapnik",
  stats: {
    yearsOfExcellence: 42,
    students: 2400,
    faculty: 180,
    alumni: 15000,
    boardResults: 100,
    achievements: 350,
  },
} as const;

export type SchoolConfig = typeof schoolConfig;
