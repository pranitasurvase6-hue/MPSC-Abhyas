// MCQs
import historyMCQs from './mcqs/history'
import geographyMCQs from './mcqs/geography'
import polityMCQs from './mcqs/polity'
import economyMCQs from './mcqs/economy-bilingual'
import scienceMCQs from './mcqs/science-bilingual'
import environmentMCQs from './mcqs/environment'
import currentAffairsMCQs from './mcqs/current-affairs'
import csatMCQs from './mcqs/csat'
import ancientHistoryMCQs from './mcqs/ancient-history'

// Maharashtra Specific MCQs
import maharashtraGeographyMCQs from './mcqs/maharashtra-geography'
import maharashtraHistoryMCQs from './mcqs/maharashtra-history'
import marathiLanguageMCQs from './mcqs/marathi-language'

// Descriptive - Bilingual (like MCQs)
import historyDescriptiveBilingual from './descriptive/history-bilingual'
import scienceDescriptiveBilingual from './descriptive/science-bilingual'
import geographyDescriptiveBilingual from './descriptive/geography-bilingual'
// Descriptive - English only (fallback)
import polityDescriptive from './descriptive/polity'
import economyDescriptive from './descriptive/economy'
import environmentDescriptive from './descriptive/environment'
import currentAffairsDescriptive from './descriptive/current-affairs'
import csatDescriptive from './descriptive/csat'

export const mcqData = {
  'History': historyMCQs,
  'Ancient History': ancientHistoryMCQs,
  'Geography': geographyMCQs,
  'Polity': polityMCQs,
  'Economy': economyMCQs,
  'Science': scienceMCQs,
  'Environment': environmentMCQs,
  'Current Affairs': currentAffairsMCQs,
  'CSAT': csatMCQs,
}

// Maharashtra Specific Subjects (for MPSC)
export const maharashtraMCQData = {
  'Maharashtra Geography': maharashtraGeographyMCQs,
  'Maharashtra History': maharashtraHistoryMCQs,
  'Marathi Language': marathiLanguageMCQs,
}

export const descriptiveData = {
  'History': historyDescriptiveBilingual,
  'Modern History': historyDescriptiveBilingual,
  'Ancient History': historyDescriptiveBilingual,
  'Medieval History': historyDescriptiveBilingual,
  'Geography': geographyDescriptiveBilingual,
  'Polity': polityDescriptive,
  'Economy': economyDescriptive,
  'Science': scienceDescriptiveBilingual,
  'Environment': environmentDescriptive,
  'Current Affairs': currentAffairsDescriptive,
  'CSAT': csatDescriptive,
}
