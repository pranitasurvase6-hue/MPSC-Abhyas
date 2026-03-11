// Previous Year Papers - All Exams
import mpscPrelims2023 from './mpsc/prelims-2023';
import mpscPrelims2025 from './mpsc/prelims-2025';
import sscCGL2023 from './ssc/cgl-2023';
import sscCHSL2023 from './ssc/chsl-2023';
import sscCGL2025Sep12 from './ssc/cgl-2025-sep12-shift1';

export const previousYearPapers = {
  'MPSC': {
    'Prelims 2023': mpscPrelims2023,
    'Prelims 2025': mpscPrelims2025
  },
  'SSC': {
    'CGL 2023': sscCGL2023,
    'CGL 2025 (12 Sep - Shift 1)': sscCGL2025Sep12,
    'CHSL 2023': sscCHSL2023
  }
};

// Get all papers for a specific exam
export const getPapersByExam = (examName) => {
  return previousYearPapers[examName] || {};
};

// Get a specific paper
export const getPaper = (examName, paperName) => {
  return previousYearPapers[examName]?.[paperName] || [];
};

export default previousYearPapers;
