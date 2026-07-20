// Board-agnostic presets. One data model, per-board presets that switch
// grading, exam structure, report-card format and compliance fields.
// Committed scope: State Board (Samacheer Kalvi) + CBSE from day one.

export type BoardCode = "State Board" | "CBSE" | "ICSE" | "Matriculation";

export type GradeBand = {
  grade: string;
  min: number; // inclusive lower bound (percentage)
  max: number; // inclusive upper bound
  point?: number; // grade point (CBSE CGPA)
  remark?: string;
};

export type ExamTerm = {
  key: string;
  label: string;
  weightage: number; // percentage contribution to final
};

export type BoardPreset = {
  code: BoardCode;
  label: string;
  /** Government / regulatory identifiers relevant to this board. */
  compliance: {
    emis: boolean; // Tamil Nadu EMIS student tracking
    udise: boolean; // national UDISE+ school code
    rte: boolean; // RTE 25% free-quota admissions
    community: boolean; // BC/MBC/SC/ST + First Graduate scholarships
    boardExam: string; // public/board exam label
  };
  /** Exam scheme used for report cards. */
  terms: ExamTerm[];
  gradeBands: GradeBand[];
  /** Report-card style hint consumed by the marks/report module. */
  reportCard: "marks-grade" | "cgpa-grade";
};

// Samacheer Kalvi FA/SA scheme with SSLC (X) / HSC (XII) public exams.
const STATE_BOARD: BoardPreset = {
  code: "State Board",
  label: "Tamil Nadu State Board (Samacheer Kalvi)",
  compliance: { emis: true, udise: true, rte: true, community: true, boardExam: "SSLC / HSC" },
  terms: [
    { key: "fa1", label: "FA 1", weightage: 10 },
    { key: "fa2", label: "FA 2", weightage: 10 },
    { key: "sa1", label: "SA 1 (Term 1)", weightage: 30 },
    { key: "fa3", label: "FA 3", weightage: 10 },
    { key: "fa4", label: "FA 4", weightage: 10 },
    { key: "sa2", label: "SA 2 (Term 2)", weightage: 30 },
  ],
  gradeBands: [
    { grade: "A+", min: 91, max: 100, remark: "Outstanding" },
    { grade: "A", min: 81, max: 90, remark: "Excellent" },
    { grade: "B+", min: 71, max: 80, remark: "Very Good" },
    { grade: "B", min: 61, max: 70, remark: "Good" },
    { grade: "C", min: 51, max: 60, remark: "Average" },
    { grade: "D", min: 35, max: 50, remark: "Pass" },
    { grade: "E", min: 0, max: 34, remark: "Needs Improvement" },
  ],
  reportCard: "marks-grade",
};

// CBSE scholastic scheme with CGPA-style grade points and board exam at X / XII.
const CBSE: BoardPreset = {
  code: "CBSE",
  label: "Central Board of Secondary Education (CBSE)",
  compliance: { emis: false, udise: true, rte: true, community: true, boardExam: "AISSE (X) / AISSCE (XII)" },
  terms: [
    { key: "pt1", label: "Periodic Test 1", weightage: 10 },
    { key: "ht", label: "Half Yearly", weightage: 30 },
    { key: "pt2", label: "Periodic Test 2", weightage: 10 },
    { key: "annual", label: "Annual Exam", weightage: 50 },
  ],
  gradeBands: [
    { grade: "A1", min: 91, max: 100, point: 10, remark: "Outstanding" },
    { grade: "A2", min: 81, max: 90, point: 9, remark: "Excellent" },
    { grade: "B1", min: 71, max: 80, point: 8, remark: "Very Good" },
    { grade: "B2", min: 61, max: 70, point: 7, remark: "Good" },
    { grade: "C1", min: 51, max: 60, point: 6, remark: "Fair" },
    { grade: "C2", min: 41, max: 50, point: 5, remark: "Average" },
    { grade: "D", min: 33, max: 40, point: 4, remark: "Pass" },
    { grade: "E", min: 0, max: 32, point: 0, remark: "Needs Improvement" },
  ],
  reportCard: "cgpa-grade",
};

// ICSE / Matriculation fall back to marks-grade until fully specified.
const ICSE: BoardPreset = {
  ...STATE_BOARD,
  code: "ICSE",
  label: "Indian Certificate of Secondary Education (ICSE)",
  compliance: { emis: false, udise: true, rte: false, community: false, boardExam: "ICSE (X) / ISC (XII)" },
};

const MATRICULATION: BoardPreset = {
  ...STATE_BOARD,
  code: "Matriculation",
  label: "Tamil Nadu Matriculation",
};

export const boardPresets: Record<BoardCode, BoardPreset> = {
  "State Board": STATE_BOARD,
  CBSE,
  ICSE,
  Matriculation: MATRICULATION,
};

export function getBoardPreset(code: BoardCode): BoardPreset {
  return boardPresets[code] ?? STATE_BOARD;
}

/** Convert a percentage to the board's grade band. */
export function gradeFor(code: BoardCode, percentage: number): GradeBand {
  const preset = getBoardPreset(code);
  return (
    preset.gradeBands.find((b) => percentage >= b.min && percentage <= b.max) ??
    preset.gradeBands[preset.gradeBands.length - 1]
  );
}
