// MCQs
import historyMCQs from './mcqs/history-bilingual'
import geographyMCQs from './mcqs/geography'
import polityMCQs from './mcqs/polity'
import economyMCQs from './mcqs/economy-bilingual'
import scienceMCQs from './mcqs/science-bilingual'
import environmentMCQs from './mcqs/environment-bilingual'
import currentAffairsMCQs from './mcqs/current-affairs'
import ancientHistoryMCQs from './mcqs/ancient-history'

export const mcqData = {
  'History': historyMCQs,
  'Ancient History': ancientHistoryMCQs,
  'Geography': geographyMCQs,
  'Polity': polityMCQs,
  'Economy': economyMCQs,
  'Science': scienceMCQs,
  'Environment': environmentMCQs,
  'Current Affairs': currentAffairsMCQs,
}

// Maharashtra subjects and CSAT are DB-only (no local data)
export const maharashtraMCQData = {}

// All descriptive questions are served from backend DB
export const descriptiveData = {}
