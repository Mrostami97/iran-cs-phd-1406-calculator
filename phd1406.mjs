/**
 * Official 1406 Iranian PhD Computer Engineering (2354), IT (2358),
 * and Computer Science / Bioinformatics (2247) Written & Stage-2 Score Calculator.
 * Based on official Sanjesh regphd1406.pdf (GMAT removed; 1-5-5 weights for 2354/2358).
 *
 * Live interactive hub & 177 past PhD PDFs: https://kunkurcomputer.ir/phd
 */

export const PHD_1406_EXAM_DATE = "2027-02-05"; // Friday 16 Bahman 1405

export const PHD_1406_SETS = {
  "2354": { name: "PhD Computer Engineering", weights: { english: 1, math: 5, specialized: 5 } },
  "2358": { name: "PhD Information Technology", weights: { english: 1, math: 5, specialized: 5 } },
  "2247-cs": { name: "PhD Computer Science (2247)", weights: { english: 1, math: 2, specialized: 3 } },
  "2247-bio": { name: "PhD Bioinformatics (2247)", weights: { english: 1, math: 0, specialized: 4 } },
};

export function percentage(correct, wrong, total) {
  if (!total || total <= 0) return 0;
  return ((3 * correct - wrong) / (3 * total)) * 100;
}

export function weightedWritten1406(setKey, { english = 0, math = 0, specialized = 0 }) {
  const cfg = PHD_1406_SETS[setKey];
  if (!cfg) throw new Error(`Unknown PhD 1406 set: ${setKey}`);
  const { english: wE, math: wM, specialized: wS } = cfg.weights;
  const denom = wE + wM + wS;
  return Number(((english * wE + math * wM + specialized * wS) / denom).toFixed(2));
}

export function stage2FinalScore({ writtenScore100, cvAndGpaScore20, interviewScore30, track = "educational" }) {
  // Educational/regular state PhD: 50% written + 50% (20% CV/GPA + 30% interview)
  // Research-oriented PhD: 30% written + 70% interview/research
  const interviewTotal50 = Math.min(50, cvAndGpaScore20 + interviewScore30);
  if (track === "research") {
    const scaled70 = (interviewTotal50 / 50) * 70;
    return Number((writtenScore100 * 0.3 + scaled70).toFixed(2));
  }
  return Number((writtenScore100 * 0.5 + interviewTotal50).toFixed(2));
}
