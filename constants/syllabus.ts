// constants/syllabus.ts — Full hardcoded IIT JEE syllabus for onboarding checklist.
import { Subject } from '../types/dashboard';

export interface SyllabusChapter {
  id: string;
  title: string;
  subject: Subject;
}

const P = (i: number, t: string): SyllabusChapter => ({ id: `p${String(i).padStart(2,'0')}`, title: t, subject: 'Physics' });
const C = (i: number, t: string): SyllabusChapter => ({ id: `c${String(i).padStart(2,'0')}`, title: t, subject: 'Chemistry' });
const M = (i: number, t: string): SyllabusChapter => ({ id: `m${String(i).padStart(2,'0')}`, title: t, subject: 'Mathematics' });

export const PHYSICS_CHAPTERS: SyllabusChapter[] = [
  'Units & Dimensions','Errors & Measurements','Vectors','Kinematics','Laws of Motion','Friction',
  'Circular Motion','Work Energy & Power','Centre of Mass','Rotational Motion','Gravitation',
  'Mechanical Properties of Solids','Mechanical Properties of Fluids','Thermal Properties of Matter',
  'Thermodynamics','Kinetic Theory of Gases','Oscillations (SHM)','Waves & Sound','Electrostatics',
  'Capacitance','Current Electricity','Moving Charges & Magnetism','Magnetism & Matter',
  'Electromagnetic Induction','Alternating Current','Electromagnetic Waves','Ray Optics','Wave Optics',
  'Dual Nature of Matter','Atoms & Nuclei','Semiconductor Electronics','Experimental Skills',
].map((t, i) => P(i + 1, t));

export const CHEMISTRY_CHAPTERS: SyllabusChapter[] = [
  'Mole Concept','Atomic Structure','States of Matter','Thermodynamics','Chemical Equilibrium',
  'Ionic Equilibrium','Redox Reactions','Solutions','Electrochemistry','Chemical Kinetics',
  'Surface Chemistry','Periodicity','Chemical Bonding','Hydrogen','s-Block','p-Block','d- & f-Block',
  'Coordination Compounds','Metallurgy','Qualitative Analysis','Environmental Chemistry','GOC',
  'Isomerism','Hydrocarbons','Haloalkanes & Haloarenes','Alcohols Phenols & Ethers',
  'Aldehydes & Ketones','Carboxylic Acids & Derivatives','Amines','Biomolecules','Polymers',
  'Chemistry in Everyday Life','Practical Organic Chemistry',
].map((t, i) => C(i + 1, t));

export const MATH_CHAPTERS: SyllabusChapter[] = [
  'Sets, Relations & Functions','Basic Mathematics','Complex Numbers','Quadratic Equations',
  'Sequence & Series','Permutations & Combinations','Binomial Theorem','Matrices','Determinants',
  'Probability','Statistics','Trigonometric Ratios','Trigonometric Equations',
  'Inverse Trigonometric Functions','Straight Lines','Pair of Straight Lines','Circle','Parabola',
  'Ellipse','Hyperbola','Limits','Continuity','Differentiability','Applications of Derivatives',
  'Indefinite Integration','Definite Integration','Differential Equations','Area Under Curves',
  'Vector Algebra','Three-Dimensional Geometry',
].map((t, i) => M(i + 1, t));

export const FULL_SYLLABUS: SyllabusChapter[] = [
  ...PHYSICS_CHAPTERS, ...CHEMISTRY_CHAPTERS, ...MATH_CHAPTERS,
];

// Groups chapters sequentially into "core topic nodes" for the skill tree (~5 chapters per node)
export function groupIntoNodes(chapters: SyllabusChapter[], size = 5) {
  const nodes: { id: string; label: string; chapterIds: string[] }[] = [];
  for (let i = 0; i < chapters.length; i += size) {
    const group = chapters.slice(i, i + size);
    nodes.push({
      id: `node_${chapters[0]?.subject ?? 'x'}_${i / size}`,
      label: group[0].title,
      chapterIds: group.map((c) => c.id),
    });
  }
  return nodes;
}