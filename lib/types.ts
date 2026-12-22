export type TemplateId = "workshop" | "management" | "custom";

export interface CertData {
  template: TemplateId;
  uniWordmark: string;
  uniLine2: string;
  uniLine3: string;
  uniLine4: string;
  uniLine5: string;
  tagline: string;
  school: string;
  logoUrl: string;
  accent: string;
  accent2: string;
  borderStyle: string;
  bgStyle: string;
  sigCount: number;
  logoSize: number;
  logoAlign: string;
  titleScale: number;
  fontFamily: string;
  fontSize: number;
  certTitle: string;
  certSubtitle: string;
  leadLine: string;
  bodyText: string;
  date: string;
  dateLabel: string;
  place: string;
  placeLabel: string;
  sigLeft: string;
  sigRight: string;
  programTitle: string;
  programSub: string;
  participationLine: string;
  sig1Name: string;
  sig1Role: string;
  sig2Name: string;
  sig2Role: string;
  sig3Name: string;
  sig3Role: string;
}

export const defaultCert: CertData = {
  template: "workshop",
  uniWordmark: "D Y PATIL",
  uniLine2: "AGRICULTURE & TECHNICAL",
  uniLine3: "UNIVERSITY",
  uniLine4: "TALSANDE KOLHAPUR",
  uniLine5: "MAHARASHTRA",
  tagline: "INNOVATE | CREATE | EXPERIENCE",
  school: "School of Engineering and Technology",
  logoUrl: "/logo.png",
  accent: "#1e3a8a",
  accent2: "#d4af37",
  borderStyle: "gold",
  bgStyle: "white",
  sigCount: 2,
  logoSize: 20,
  logoAlign: "center",
  titleScale: 100,
  fontFamily: "serif",
  fontSize: 14,
  certTitle: "CERTIFICATE",
  certSubtitle: "of Participation",
  leadLine: "This is to certify that",
  bodyText: "For successfully participating in the One-Day Faculty Development Workshop on Outcome-Based Education (OBE) & Entrepreneurship organized by D.Y. Patil Agriculture & Technical University, Talsande with the objective of enhancing knowledge and understanding of Outcome-Based Education, curriculum design, assessment strategies and entrepreneurial competencies. We appreciate the participants active involvement in the workshop.",
  date: "17th October 2026",
  dateLabel: "Date",
  place: "Talsande,Kolhapur",
  placeLabel: "Place",
  sigLeft: "Dean SET",
  sigRight: "Dean Academics",
  programTitle: "YOUTH INITIATIVE PROGRAM FOR GREEN FUTURE",
  programSub: "(YIPFGF-2026)",
  participationLine: "Their valuable participation in 'YIPFGF-2026' organized by under the subject of CESR,School of Management, D. Y. Patil Agriculture and Technical University, Talsande",
  sig1Name: "Mrs. Reshma A. Beig",
  sig1Role: "Faculty Coordinator",
  sig2Name: "Dr. Shubhangi S. Jagtap",
  sig2Role: "HOD",
  sig3Name: "Prof.(Dr.) Murali M.Bhupathi",
  sig3Role: "Dean",
};

////////////////////
// export type TemplateId = "workshop" | "management";

// export interface CertData {
//   template: TemplateId;
//   uniWordmark: string;
//   uniLine2: string;
//   uniLine3: string;
//   uniLine4: string;
//   uniLine5: string;
//   tagline: string;
//   school: string;
//   logoUrl: string;
//   accent: string;
//   fontFamily: string;
//   fontSize: number;
//   certTitle: string;
//   certSubtitle: string;
//   leadLine: string;
//   bodyText: string;
//   date: string;
//   dateLabel: string;
//   place: string;
//   placeLabel: string;
//   sigLeft: string;
//   sigRight: string;
//   programTitle: string;
//   programSub: string;
//   participationLine: string;
//   sig1Name: string;
//   sig1Role: string;
//   sig2Name: string;
//   sig2Role: string;
//   sig3Name: string;
//   sig3Role: string;
// }

// export const defaultCert: CertData = {
//   template: "workshop",
//   uniWordmark: "D Y PATIL",
//   uniLine2: "AGRICULTURE & TECHNICAL",
//   uniLine3: "UNIVERSITY",
//   uniLine4: "TALSANDE KOLHAPUR",
//   uniLine5: "MAHARASHTRA",
//   tagline: "INNOVATE | CREATE | EXPERIENCE",
//   school: "School of Engineering and Technology",
//   logoUrl: "/logo.png",
//   accent: "#1e3a8a",
//   fontFamily: "serif",
//   fontSize: 14,
//   certTitle: "CERTIFICATE",
//   certSubtitle: "of Participation",
//   leadLine: "This is to certify that",
//   bodyText: "For successfully participating in the One-Day Faculty Development Workshop on Outcome-Based Education (OBE) & Entrepreneurship organized by D.Y. Patil Agriculture & Technical University, Talsande with the objective of enhancing knowledge and understanding of Outcome-Based Education, curriculum design, assessment strategies and entrepreneurial competencies. We appreciate the participants active involvement in the workshop.",
//   date: "17th October 2026",
//   dateLabel: "Date",
//   place: "Talsande,Kolhapur",
//   placeLabel: "Place",
//   sigLeft: "Dean SET",
//   sigRight: "Dean Academics",
//   programTitle: "YOUTH INITIATIVE PROGRAM FOR GREEN FUTURE",
//   programSub: "(YIPFGF-2026)",
//   participationLine: "Their valuable participation in 'YIPFGF-2026' organized by under the subject of CESR,School of Management, D. Y. Patil Agriculture and Technical University, Talsande",
//   sig1Name: "Mrs. Reshma A. Beig",
//   sig1Role: "Faculty Coordinator",
//   sig2Name: "Dr. Shubhangi S. Jagtap",
//   sig2Role: "HOD",
//   sig3Name: "Prof.(Dr.) Murali M.Bhupathi",
//   sig3Role: "Dean",
// };