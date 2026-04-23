import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Navbar from '../components/Navbar'
import { ChevronDown, ChevronRight, BookOpen, ArrowLeft } from 'lucide-react'

const mpscSyllabusData = {
  'civil-services': {
    title: 'MPSC Civil Services (Rajyaseva) - Group A & B',
    titleMr: 'महाराष्ट्र राज्यसेवा परीक्षा',
    description: 'Maharashtra Rajyaseva Prelims + Mains Syllabus',
    exams: [
      {
        name: 'Prelims (Paper I - GS)',
        subjects: [
          { name: 'History of India & Maharashtra', topics: ['Ancient India', 'Medieval India', 'Modern India & Freedom Movement', 'History of Maharashtra', 'Social Reform Movements in Maharashtra'] },
          { name: 'Geography of India & Maharashtra', topics: ['Physical Geography', 'Climate & Monsoon', 'Rivers & Water Resources', 'Agriculture', 'Geography of Maharashtra'] },
          { name: 'Indian Polity & Governance', topics: ['Constitution of India', 'Parliament & State Legislature', 'Judiciary', 'Local Self Government', 'Panchayati Raj'] },
          { name: 'Economy', topics: ['Indian Economy', 'Economic Planning', 'Agriculture Economy', 'Industry & Trade', 'Maharashtra Economy'] },
          { name: 'Science & Technology', topics: ['General Science', 'Environment & Ecology', 'Space Technology', 'IT & Computers', 'Biotechnology'] },
          { name: 'Current Affairs', topics: ['National Events', 'International Events', 'Awards & Honours', 'Sports', 'Maharashtra Current Affairs'] },
        ]
      },
      {
        name: 'Prelims (Paper II - CSAT)',
        subjects: [
          { name: 'Comprehension', topics: ['Reading Comprehension', 'Passage Analysis'] },
          { name: 'Logical Reasoning', topics: ['Verbal Reasoning', 'Non-Verbal Reasoning', 'Analytical Ability'] },
          { name: 'Mental Ability', topics: ['Number Series', 'Coding-Decoding', 'Blood Relations', 'Direction Sense'] },
          { name: 'Basic Numeracy', topics: ['Arithmetic', 'Data Interpretation', 'Basic Mathematics'] },
          { name: 'English & Marathi', topics: ['Grammar', 'Vocabulary', 'Comprehension'] },
        ]
      },
      {
        name: 'Mains (GS Paper I)',
        subjects: [
          { name: 'History, Geography & Culture', topics: ['Indian History', 'Maharashtra History', 'World Geography', 'Indian Geography', 'Art & Culture'] },
          { name: 'Maharashtra Specific', topics: ['History of Maharashtra', 'Geography of Maharashtra', 'Culture & Heritage', 'Social Movements', 'Saints & Reformers'] },
        ]
      },
      {
        name: 'Mains (GS Paper II)',
        subjects: [
          { name: 'Indian Constitution & Polity', topics: ['Constitutional Framework', 'Fundamental Rights & Duties', 'DPSP', 'Union & State Relations', 'Emergency Provisions'] },
          { name: 'Governance', topics: ['Public Administration', 'E-Governance', 'RTI', 'Transparency & Accountability', 'Civil Services'] },
          { name: 'Social Issues', topics: ['Poverty & Unemployment', 'Education', 'Health', 'Women Empowerment', 'SC/ST Issues'] },
        ]
      },
      {
        name: 'Mains (GS Paper III)',
        subjects: [
          { name: 'Economy', topics: ['Indian Economy Overview', 'Budget & Fiscal Policy', 'Banking & Finance', 'Agriculture', 'Industry & Infrastructure'] },
          { name: 'Science & Technology', topics: ['Science in Daily Life', 'IT & Computers', 'Space & Defence', 'Environment', 'Biotechnology'] },
          { name: 'Disaster Management', topics: ['Types of Disasters', 'Disaster Management Act', 'NDMA', 'Maharashtra Disaster Management'] },
        ]
      },
      {
        name: 'Mains (GS Paper IV)',
        subjects: [
          { name: 'Ethics & Integrity', topics: ['Ethics in Public Administration', 'Attitude & Aptitude', 'Emotional Intelligence', 'Moral Thinkers', 'Case Studies'] },
          { name: 'Human Values', topics: ['Lessons from Lives of Great Leaders', 'Role of Family & Society', 'Probity in Governance'] },
        ]
      },
    ]
  },
  'group-b': {
    title: 'MPSC Group B (Gazetted) Services',
    titleMr: 'महाराष्ट्र राज्यसेवा गट-ब (राजपत्रित)',
    description: 'State Services Group B Prelims + Mains',
    exams: [
      {
        name: 'Prelims (Combined)',
        subjects: [
          { name: 'General Knowledge', topics: ['History of India', 'Geography', 'Indian Polity', 'Economy', 'Science & Technology', 'Current Affairs'] },
          { name: 'Maharashtra GK', topics: ['History of Maharashtra', 'Geography of Maharashtra', 'Maharashtra Polity', 'Maharashtra Economy', 'Culture & Heritage'] },
          { name: 'Reasoning & Aptitude', topics: ['Logical Reasoning', 'Numerical Ability', 'Mental Ability', 'English Comprehension', 'Marathi Comprehension'] },
        ]
      },
      {
        name: 'Mains',
        subjects: [
          { name: 'Marathi & English', topics: ['Marathi Grammar', 'Marathi Essay', 'English Grammar', 'English Essay', 'Translation'] },
          { name: 'General Studies I', topics: ['History', 'Geography', 'Polity', 'Economy', 'Science'] },
          { name: 'General Studies II', topics: ['Maharashtra Specific Topics', 'Current Affairs', 'Social Issues', 'Governance'] },
        ]
      },
    ]
  },
  'group-c': {
    title: 'MPSC Group C (Non-Gazetted) Services',
    titleMr: 'महाराष्ट्र राज्यसेवा गट-क (अराजपत्रित)',
    description: 'Clerk, Tax Assistant, Stenographer etc.',
    exams: [
      {
        name: 'Prelims',
        subjects: [
          { name: 'General Knowledge', topics: ['History', 'Geography', 'Polity', 'Economy', 'Science', 'Current Affairs'] },
          { name: 'Maharashtra GK', topics: ['Maharashtra History', 'Maharashtra Geography', 'Maharashtra Culture', 'Current Affairs Maharashtra'] },
          { name: 'Aptitude', topics: ['Arithmetic', 'Reasoning', 'English', 'Marathi', 'Computer Basics'] },
        ]
      },
      {
        name: 'Mains',
        subjects: [
          { name: 'Marathi', topics: ['Grammar', 'Comprehension', 'Essay', 'Letter Writing'] },
          { name: 'English', topics: ['Grammar', 'Comprehension', 'Essay'] },
          { name: 'General Studies', topics: ['History', 'Geography', 'Polity', 'Economy', 'Science', 'Current Affairs'] },
          { name: 'Arithmetic', topics: ['Number System', 'Percentage', 'Ratio & Proportion', 'Time & Work', 'Data Interpretation'] },
        ]
      },
    ]
  },
  'psi-sti-aso': {
    title: 'MPSC PSI / STI / ASO Combined Exam',
    titleMr: 'पोलीस उपनिरीक्षक / विक्रीकर निरीक्षक / सहायक कक्ष अधिकारी',
    description: 'Police Sub-Inspector, Sales Tax Inspector, Assistant Section Officer',
    exams: [
      {
        name: 'Prelims (Paper I)',
        subjects: [
          { name: 'History', topics: ['Ancient India', 'Medieval India', 'Modern India', 'Maharashtra History', 'Freedom Movement'] },
          { name: 'Geography', topics: ['World Geography', 'Indian Geography', 'Maharashtra Geography', 'Physical Geography', 'Economic Geography'] },
          { name: 'Polity', topics: ['Indian Constitution', 'Parliament', 'State Government', 'Local Bodies', 'Judiciary'] },
          { name: 'Economy', topics: ['Indian Economy', 'Maharashtra Economy', 'Budget', 'Banking', 'Agriculture'] },
          { name: 'Science', topics: ['Physics', 'Chemistry', 'Biology', 'Environment', 'Technology'] },
          { name: 'Current Affairs', topics: ['National', 'International', 'Maharashtra', 'Sports', 'Awards'] },
        ]
      },
      {
        name: 'Prelims (Paper II - CSAT)',
        subjects: [
          { name: 'Reasoning', topics: ['Verbal Reasoning', 'Non-Verbal Reasoning', 'Logical Reasoning'] },
          { name: 'Numerical Ability', topics: ['Arithmetic', 'Data Interpretation', 'Basic Maths'] },
          { name: 'Language', topics: ['Marathi Comprehension', 'English Comprehension'] },
        ]
      },
      {
        name: 'Mains',
        subjects: [
          { name: 'Marathi & English', topics: ['Marathi Essay', 'Marathi Grammar', 'English Essay', 'English Grammar'] },
          { name: 'General Studies I', topics: ['History', 'Geography', 'Polity', 'Economy'] },
          { name: 'General Studies II', topics: ['Science & Technology', 'Environment', 'Current Affairs', 'Maharashtra Specific'] },
        ]
      },
    ]
  },
  'engineering': {
    title: 'MPSC Engineering Services',
    titleMr: 'महाराष्ट्र अभियांत्रिकी सेवा',
    description: 'Civil, Mechanical, Electrical Engineering Posts',
    exams: [
      {
        name: 'Prelims',
        subjects: [
          { name: 'General Studies', topics: ['History', 'Geography', 'Polity', 'Economy', 'Science', 'Current Affairs', 'Maharashtra GK'] },
          { name: 'Engineering Aptitude', topics: ['Basic Engineering Concepts', 'Technical Reasoning', 'Engineering Mathematics'] },
        ]
      },
      {
        name: 'Mains (Technical)',
        subjects: [
          { name: 'Civil Engineering', topics: ['Structural Engineering', 'Geotechnical Engineering', 'Transportation Engineering', 'Environmental Engineering', 'Fluid Mechanics'] },
          { name: 'Mechanical Engineering', topics: ['Thermodynamics', 'Fluid Mechanics', 'Machine Design', 'Manufacturing', 'Industrial Engineering'] },
          { name: 'Electrical Engineering', topics: ['Circuit Theory', 'Electrical Machines', 'Power Systems', 'Control Systems', 'Electronics'] },
        ]
      },
    ]
  },
}

export default function Syllabus() {
  const { group } = useParams()
  const [openExam, setOpenExam] = useState(0)
  const [openSubject, setOpenSubject] = useState(null)

  const groupKey = group || 'civil-services'
  const data = mpscSyllabusData[groupKey] || mpscSyllabusData['civil-services']

  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>{data.title} Syllabus | Abhyas - MPSC Exam Preparation</title>
        <meta name="description" content={`Complete ${data.title} syllabus with all subjects and topics. Free MPSC syllabus guide in Marathi and English on Abhyas.`} />
        <meta name="keywords" content={`${data.title} syllabus, MPSC syllabus 2025, MPSC syllabus Marathi, MPSC syllabus PDF, Maharashtra Civil Services syllabus, MPSC Rajyaseva syllabus, MPSC Group B syllabus, MPSC Group C syllabus, PSI STI ASO syllabus, MPSC prelims syllabus, MPSC mains syllabus, MPSC subject wise syllabus, MPSC History syllabus, MPSC Geography syllabus, MPSC Polity syllabus, MPSC Economy syllabus, MPSC Science syllabus, MPSC Current Affairs syllabus, MPSC CSAT syllabus, महाराष्ट्र लोकसेवा आयोग अभ्यासक्रम, MPSC अभ्यासक्रम 2025, राज्यसेवा अभ्यासक्रम, MPSC important topics, MPSC exam pattern`} />
        <link rel="canonical" href={`https://abhyas.in/syllabus/mpsc/${groupKey}`} />
      </Helmet>
      <Navbar />
      <div className="container mx-auto px-4 py-8 max-w-4xl">

        {/* Header */}
        <div className="mb-6">
          <Link to="/" className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700 mb-4">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back
          </Link>
          <h1 className="text-2xl font-bold text-[#1f2f4a]">{data.title}</h1>
          <p className="text-gray-500 mt-1">{data.titleMr}</p>
          <p className="text-sm text-gray-400 mt-1">{data.description}</p>
        </div>

        {/* Group Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {Object.entries(mpscSyllabusData).map(([key, val]) => (
            <Link key={key} to={`/syllabus/mpsc/${key}`}>
              <button className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                groupKey === key
                  ? 'bg-[#1f2f4a] text-white'
                  : 'bg-white border border-gray-300 text-gray-600 hover:bg-gray-50'
              }`}>
                {val.title.split(' ').slice(0, 3).join(' ')}
              </button>
            </Link>
          ))}
        </div>

        {/* Exam Sections */}
        <div className="space-y-3">
          {data.exams.map((exam, examIdx) => (
            <div key={examIdx} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <button
                onClick={() => setOpenExam(openExam === examIdx ? null : examIdx)}
                className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50"
              >
                <div className="flex items-center gap-3">
                  <BookOpen className="w-5 h-5 text-[#1f2f4a]" />
                  <span className="font-semibold text-gray-800">{exam.name}</span>
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                    {exam.subjects.length} subjects
                  </span>
                </div>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${openExam === examIdx ? 'rotate-180' : ''}`} />
              </button>

              {openExam === examIdx && (
                <div className="border-t border-gray-100 divide-y divide-gray-100">
                  {exam.subjects.map((subject, subIdx) => {
                    const key = `${examIdx}-${subIdx}`
                    return (
                      <div key={subIdx}>
                        <button
                          onClick={() => setOpenSubject(openSubject === key ? null : key)}
                          className="w-full flex items-center justify-between px-6 py-3 text-left hover:bg-blue-50"
                        >
                          <span className="text-sm font-medium text-gray-700">{subject.name}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-400">{subject.topics.length} topics</span>
                            <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform ${openSubject === key ? 'rotate-90' : ''}`} />
                          </div>
                        </button>
                        {openSubject === key && (
                          <div className="px-8 pb-3 flex flex-wrap gap-2">
                            {subject.topics.map((topic, tIdx) => (
                              <span key={tIdx} className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full border border-gray-200">
                                {topic}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          ))}
        </div>

        <p className="text-xs text-gray-400 text-center mt-8">
          Source: MPSC Official Syllabus | mpsc.gov.in
        </p>
      </div>
    </div>
  )
}
