import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import Navbar from '../components/Navbar'
import SubjectSidebar from '../components/SubjectSidebar'
import { BookOpen, FileText, ArrowUp } from 'lucide-react'
import { mcqData, descriptiveData, maharashtraMCQData } from '../data/index'
import historyMCQsBilingual from '../data/mcqs/history-bilingual'
import modernIndiaMCQs from '../data/mcqs/modern-india'
import ancientHistoryMCQs from '../data/mcqs/ancient-history'
import geographyMCQs from '../data/mcqs/geography'
import polityMCQs from '../data/mcqs/polity'
import { useLanguage } from '../context/LanguageContext'
import axios from 'axios'

console.log('PracticeHub loaded')
console.log('Geography MCQs:', geographyMCQs?.length || 0)
console.log('Modern India MCQs:', modernIndiaMCQs?.length || 0)
console.log('Polity MCQs:', polityMCQs?.length || 0)

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1'

export default function PracticeHub() {
  const [selectedSubject, setSelectedSubject] = useState('Modern History')
  const [selectedType, setSelectedType] = useState('MCQ')
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Block copy/cut/select on this page
  useEffect(() => {
    const block = (e) => e.preventDefault()
    const blockKeys = (e) => {
      if ((e.ctrlKey || e.metaKey) && ['c', 'x', 'a', 'u'].includes(e.key.toLowerCase())) {
        e.preventDefault()
      }
    }
    document.addEventListener('copy', block)
    document.addEventListener('cut', block)
    document.addEventListener('selectstart', block)
    document.addEventListener('keydown', blockKeys)
    return () => {
      document.removeEventListener('copy', block)
      document.removeEventListener('cut', block)
      document.removeEventListener('selectstart', block)
      document.removeEventListener('keydown', blockKeys)
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const subjects = [
    { 
      name: 'History', 
      icon: '📚', 
      subTopics: [
        { name: 'Modern History', icon: '🇮🇳' },
        { name: 'Ancient History', icon: '🏛️' },
        { name: 'Medieval History', icon: '🏰' }
      ]
    },
    { name: 'Geography', icon: '🌍' },
    { name: 'Polity', icon: '⚖️' },
    { name: 'Economy', icon: '💰' },
    { name: 'Science', icon: '🔬' },
    { name: 'Environment', icon: '🌱' },
    { name: 'Current Affairs', icon: '📰' },
    { name: 'CSAT', icon: '🧮' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>MPSC Practice Hub - MCQ & Descriptive Questions | Abhyas</title>
        <meta name="description" content="Practice MPSC exam questions with MCQs and descriptive answers in Marathi and English. History, Geography, Polity, Economy, Science, Current Affairs for MPSC preparation." />
        <meta name="keywords" content="MPSC MCQ practice, MPSC questions, Maharashtra Civil Services practice, MPSC History Geography Polity, MPSC preparation online, MPSC free MCQ, MPSC objective questions, MPSC practice test, MPSC mock test free, MPSC bilingual questions Marathi English, MPSC History MCQ, MPSC Geography MCQ, MPSC Polity MCQ, MPSC Economy MCQ, MPSC Science MCQ, MPSC Current Affairs MCQ, MPSC CSAT practice, MPSC descriptive questions, MPSC answer writing, MPSC 2025 practice, Maharashtra Rajyaseva MCQ, MPSC Group B MCQ, MPSC Group C MCQ, PSI STI ASO practice questions, MPSC important questions, MPSC question bank free, MPSC online practice, महाराष्ट्र लोकसेवा आयोग MCQ, MPSC अभ्यास प्रश्न" />
        <link rel="canonical" href="https://abhyas.in/practice-hub" />
      </Helmet>
      <Navbar />
      
      <div className="lg:hidden bg-gradient-to-r from-blue-500 to-blue-400 p-4 shadow-md">
        <div className="bg-white rounded-lg p-3">
          <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">
            📚 Select Subject
          </label>
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-base font-medium text-gray-900 cursor-pointer"
          >
            {subjects.map((subject) => (
              <option key={subject.name} value={subject.name}>
                {subject.icon} {subject.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex">
        <SubjectSidebar 
          subjects={subjects}
          selectedSubject={selectedSubject}
          onSelectSubject={setSelectedSubject}
        />

        <div className="flex-1 lg:ml-64 p-3 lg:p-4 w-full">
          {/* Compact Header with Type Selector */}
          <div className="bg-white rounded-lg shadow-sm mb-3 p-3">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <h2 className="text-lg font-bold text-[#1f2f4a] sm:min-w-[200px]">
                {selectedSubject} - {selectedType}
              </h2>
              <div className="flex items-center gap-2 sm:ml-auto">
                <button
                  onClick={() => setSelectedType('MCQ')}
                  className={`flex-1 sm:flex-none py-2 px-4 rounded-lg font-medium transition-all ${
                    selectedType === 'MCQ'
                      ? 'bg-[#1f2f4a] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-center space-x-2">
                    <BookOpen className="w-4 h-4" />
                    <span>MCQ</span>
                  </div>
                </button>
                <button
                  onClick={() => setSelectedType('Descriptive')}
                  className={`flex-1 sm:flex-none py-2 px-4 rounded-lg font-medium transition-all ${
                    selectedType === 'Descriptive'
                      ? 'bg-[#1f2f4a] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-center space-x-2">
                    <FileText className="w-4 h-4" />
                    <span>Descriptive</span>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Questions Container */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-3 lg:p-4">
              {selectedType === 'MCQ' ? (
                <MCQListComponent subject={selectedSubject} />
              ) : (
                <DescriptiveListComponent subject={selectedSubject} />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-20 right-6 bg-[#1f2f4a] hover:bg-[#2a3f5f] text-white p-3 rounded-full shadow-lg transition-all duration-300 z-50"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Scroll to Bottom Button */}
      {!showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
          className="fixed bottom-20 right-6 bg-[#1f2f4a] hover:bg-[#2a3f5f] text-white p-3 rounded-full shadow-lg transition-all duration-300 z-50"
          aria-label="Scroll to bottom"
        >
          <ArrowUp className="w-5 h-5 rotate-180" />
        </button>
      )}
    </div>
  )
}

function MCQListComponent({ subject }) {
  const { displayMode } = useLanguage()
  const [allQuestions, setAllQuestions] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedAnswers, setSelectedAnswers] = useState({}) // Track selected answers
  const [showExplanations, setShowExplanations] = useState({}) // Track which explanations to show
  const questionsPerPage = 10
  
  useEffect(() => {
    fetchQuestions()
  }, [subject])

  const fetchQuestions = async () => {
    setLoading(true)
    setCurrentPage(1)
    
    try {
      // Get local questions first
      let localQuestions = []
      if (subject === 'History') {
        localQuestions = historyMCQsBilingual
      } else if (subject === 'Modern History') {
        localQuestions = modernIndiaMCQs
      } else if (subject === 'Ancient History') {
        localQuestions = ancientHistoryMCQs
      } else if (subject === 'Geography') {
        localQuestions = geographyMCQs
      } else if (subject === 'Polity') {
        localQuestions = polityMCQs
      } else if (maharashtraMCQData[subject]) {
        // Maharashtra specific subjects
        localQuestions = maharashtraMCQData[subject]
      } else {
        localQuestions = mcqData[subject] || []
      }
      
      const filteredLocal = localQuestions.filter(q => q && q.question)
      
      // Show local questions immediately - no loading screen
      setAllQuestions(filteredLocal)
      setLoading(false)

      // Maharashtra subjects and CSAT are DB-only, skip local fallback and backend merge
      const localOnlySubjects = []
      if (localOnlySubjects.includes(subject)) return
      
      // Then fetch from backend in background and merge silently
      let backendQuestions = []
      try {
        const subjectsRes = await fetch(`${API_URL}/questions/subjects`)
        if (subjectsRes.ok) {
          const allSubjects = await subjectsRes.json()
          const subjectData = allSubjects.find(s => s.name === subject)
          console.log(`🔍 Looking for subject: "${subject}", found:`, subjectData)
          
          if (subjectData) {
            const questionsRes = await fetch(`${API_URL}/questions/questions?subject_id=${subjectData.id}&limit=10000`)
            if (questionsRes.ok) {
              const data = await questionsRes.json()
              backendQuestions = data.questions || []
              console.log(`✅ Fetched ${backendQuestions.length} questions from backend for ${subject}`)
            }
          } else {
            // fallback: try fetching by subject name directly
            const questionsRes = await fetch(`${API_URL}/questions/questions?subject_name=${encodeURIComponent(subject)}&limit=10000`)
            if (questionsRes.ok) {
              const data = await questionsRes.json()
              backendQuestions = data.questions || []
              console.log(`✅ Fetched ${backendQuestions.length} questions (by name) for ${subject}`)
            }
          }
        }
      } catch (err) {
        console.log('Backend not available, using local data only', err)
      }
      
      // Merge: LOCAL FIRST, then backend
      const mergedQuestions = [...filteredLocal]
      const localQuestionTexts = new Set(
        filteredLocal.map(q => {
          if (typeof q.question === 'string') return q.question.toLowerCase().trim()
          return (q.question.en || '').toLowerCase().trim()
        })
      )
      
      // Add backend questions that are not already in local
      backendQuestions.forEach(backendQ => {
        if (!backendQ || !backendQ.question) return
        
        const backendText = typeof backendQ.question === 'string' 
          ? backendQ.question.toLowerCase().trim()
          : (backendQ.question.en || '').toLowerCase().trim()
        
        if (!localQuestionTexts.has(backendText)) {
          mergedQuestions.push(backendQ)
        }
      })
      
      console.log('📊 Merge Debug:', {
        subject,
        backendCount: backendQuestions.length,
        localCount: filteredLocal.length,
        totalAfterMerge: mergedQuestions.length
      })
      
      // Update with final merged questions (count will update silently)
      setAllQuestions(mergedQuestions)
      
    } catch (err) {
      console.error('Error:', err)
      setLoading(false)
      // Fallback to local only
      let localQuestions = []
      if (subject === 'History') {
        localQuestions = historyMCQsBilingual
      } else if (subject === 'Modern History') {
        localQuestions = modernIndiaMCQs
      } else {
        localQuestions = mcqData[subject] || []
      }
      setAllQuestions(localQuestions.filter(q => q && q.question))
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="space-y-3">
        {/* Loading Skeleton */}
        <div className="bg-[#1f2f4a]/5 border-l-4 border-[#1f2f4a] p-2 rounded flex items-center justify-between">
          <div className="h-4 bg-gray-300 rounded w-40 animate-pulse"></div>
          <div className="flex items-center gap-1">
            <div className="w-8 h-8 bg-gray-200 rounded"></div>
            <div className="w-10 h-8 bg-gray-200 rounded"></div>
            <div className="w-8 h-8 bg-gray-200 rounded"></div>
          </div>
        </div>
        
        {/* Question Skeletons */}
        {[1, 2, 3].map((i) => (
          <div key={i} className="border border-gray-200 rounded-lg p-3 bg-white animate-pulse">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-8 h-6 bg-gray-200 rounded"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </div>
              <div className="w-8 h-6 bg-gray-200 rounded"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {[1, 2, 3, 4].map((j) => (
                <div key={j} className="h-10 bg-gray-100 rounded"></div>
              ))}
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (allQuestions.length === 0) {
    return (
      <div className="bg-yellow-50 border-l-4 border-yellow-600 p-6 rounded">
        <p className="text-yellow-800">
          ⚠️ No questions available for {subject} yet.
        </p>
      </div>
    )
  }

  // Pagination calculations
  const totalPages = Math.ceil(allQuestions.length / questionsPerPage)
  const startIndex = (currentPage - 1) * questionsPerPage
  const endIndex = startIndex + questionsPerPage
  const currentQuestions = allQuestions.slice(startIndex, endIndex)

  // Debug logging
  console.log('📊 Pagination Debug:')
  console.log('  Total Questions:', allQuestions.length)
  console.log('  Questions Per Page:', questionsPerPage)
  console.log('  Current Page:', currentPage)
  console.log('  Total Pages:', totalPages)
  console.log('  Start Index:', startIndex)
  console.log('  End Index:', endIndex)
  console.log('  Current Questions Count:', currentQuestions.length)
  console.log('  First question on page:', currentQuestions[0]?.question?.en || currentQuestions[0]?.question || 'None')

  // Debug: Check if current page is valid
  if (currentPage > totalPages && totalPages > 0) {
    setCurrentPage(1)
  }

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const isBackendData = (q) => q && q.question && !q.question.en && !q.question_mr
  const isBilingual = (q) => {
    if (!q) return false
    // Check if it's backend bilingual data
    if (q.question_mr || q.options_mr || q.explanation_mr) return true
    // Check if it's frontend bilingual data
    return typeof q.question === 'object' && q.question.en
  }

  const getQuestionText = (q) => {
    if (!q || !q.question) return 'Question not available'
    
    // Backend bilingual format
    if (q.question_mr) {
      if (displayMode === 'en') return q.question
      if (displayMode === 'mr') return q.question_mr
      return (
        <div className="space-y-1">
          <p>{q.question}</p>
          <p className="text-gray-600">{q.question_mr}</p>
        </div>
      )
    }
    
    // Frontend bilingual format
    if (typeof q.question === 'object' && q.question.en) {
      if (displayMode === 'en') return q.question.en
      if (displayMode === 'mr') return q.question.mr
      return (
        <div className="space-y-1">
          <p>{q.question.en}</p>
          <p className="text-gray-600">{q.question.mr}</p>
        </div>
      )
    }
    
    return q.question
  }

  const getOptionText = (q, index) => {
    if (!q || !q.options) return ''
    
    // Backend bilingual format
    if (q.options_mr && q.options_mr[index]) {
      if (displayMode === 'en') return q.options[index] || ''
      if (displayMode === 'mr') return q.options_mr[index] || ''
      return (
        <div>
          <div>{q.options[index]}</div>
          <div className="text-sm text-gray-600">{q.options_mr[index]}</div>
        </div>
      )
    }
    
    // Frontend bilingual format
    if (typeof q.options === 'object' && q.options.en) {
      if (displayMode === 'en') return q.options.en[index]
      if (displayMode === 'mr') return q.options.mr[index]
      return (
        <div>
          <div>{q.options.en[index]}</div>
          <div className="text-sm text-gray-600">{q.options.mr[index]}</div>
        </div>
      )
    }
    
    return q.options[index] || ''
  }

  const formatExplanation = (text) => {
    if (!text) return 'No explanation available'
    // Split on \n and render each line separately so maths steps show properly
    const lines = text.split('\n').filter(l => l.trim() !== '')
    if (lines.length <= 1) return text
    return (
      <div className="space-y-1">
        {lines.map((line, i) => (
          <p key={i} className="text-base text-gray-700">{line}</p>
        ))}
      </div>
    )
  }

  const getExplanationText = (q) => {
    if (!q) return 'No explanation available'
    
    // Backend bilingual format
    if (q.explanation_mr) {
      if (displayMode === 'en') return formatExplanation(q.explanation || 'No explanation available')
      if (displayMode === 'mr') return formatExplanation(q.explanation_mr)
      return (
        <div className="space-y-3">
          <div>{formatExplanation(q.explanation)}</div>
          <div className="text-gray-600">{formatExplanation(q.explanation_mr)}</div>
        </div>
      )
    }
    
    // Frontend bilingual format
    if (typeof q.explanation === 'object' && q.explanation.en) {
      if (displayMode === 'en') return formatExplanation(q.explanation.en)
      if (displayMode === 'mr') return formatExplanation(q.explanation.mr)
      return (
        <div className="space-y-3">
          <div>{formatExplanation(q.explanation.en)}</div>
          <div className="text-gray-600">{formatExplanation(q.explanation.mr)}</div>
        </div>
      )
    }
    
    return formatExplanation(q.explanation || 'No explanation available')
  }

  const getCorrectAnswer = (q) => {
    if (!q) return 0
    return q.correct_answer !== undefined ? q.correct_answer : q.correctAnswer
  }

  const getOptionsArray = (q) => {
    if (!q || !q.options) return []
    
    // Backend bilingual format
    if (q.options_mr && Array.isArray(q.options_mr)) {
      return q.options
    }
    
    // Frontend bilingual format
    if (typeof q.options === 'object' && q.options.en && Array.isArray(q.options.en)) {
      return q.options.en
    }
    
    // Simple array format
    if (Array.isArray(q.options)) {
      return q.options
    }
    
    return []
  }

  return (
    <div className="space-y-3">
      {/* Compact Pagination with Arrow Navigation */}
      <div className="bg-[#1f2f4a]/5 border-l-4 border-[#1f2f4a] p-2 rounded flex items-center justify-between">
        <p className="text-[#1f2f4a] font-semibold text-sm">
          Total Questions: <span className="font-bold">{allQuestions.length}</span>
        </p>
        <div className="flex items-center gap-1">
          {/* Previous Arrow */}
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className={`w-8 h-8 rounded flex items-center justify-center font-bold transition-all ${
              currentPage === 1
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-[#1f2f4a] text-white hover:bg-[#2a3f5f]'
            }`}
            title="Previous Page"
          >
            &lt;
          </button>
          
          {/* Current Page Number */}
          <div className="w-10 h-8 bg-white border-2 border-[#1f2f4a] text-[#1f2f4a] rounded flex items-center justify-center font-bold text-sm">
            {currentPage}
          </div>
          
          {/* Next Arrow */}
          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`w-8 h-8 rounded flex items-center justify-center font-bold transition-all ${
              currentPage === totalPages
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-[#1f2f4a] text-white hover:bg-[#2a3f5f]'
            }`}
            title="Next Page"
          >
            &gt;
          </button>
        </div>
      </div>

      {currentQuestions.length === 0 ? (
        <div className="bg-yellow-50 border-l-4 border-yellow-600 p-6 rounded">
          <p className="text-yellow-800">
            ⚠️ No questions on this page. Please go back to page 1.
          </p>
          <button
            onClick={() => goToPage(1)}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Go to Page 1
          </button>
        </div>
      ) : (
        currentQuestions.map((q, qIndex) => {
        const correctAnswer = getCorrectAnswer(q)
        const optionsArray = getOptionsArray(q)
        const questionId = q.id || `${startIndex + qIndex}`
        const selectedAnswer = selectedAnswers[questionId]
        const showExplanation = showExplanations[questionId]
        const isAnswered = selectedAnswer !== undefined
        
        return (
          <div key={questionId} className="border border-gray-200 rounded-xl p-6 bg-white hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4 pb-4 border-b border-gray-100">
              <div className="flex-1">
                <span className="inline-block bg-[#1f2f4a] text-white text-base font-medium px-3 py-1 rounded-lg mb-3">
                  Question {startIndex + qIndex + 1}
                </span>
                <div className="text-xl font-medium text-gray-900 mt-2">
                  {getQuestionText(q)}
                </div>
              </div>
              <div className="flex flex-col items-end space-y-2 ml-4">
                <span className="text-sm bg-gray-100 text-gray-700 px-3 py-1 rounded-full">{q.marks || 2} Marks</span>
                <span className="text-sm bg-gray-100 text-gray-700 px-3 py-1 rounded-full">{q.difficulty || 'Medium'}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
              {optionsArray && optionsArray.length > 0 ? (
                optionsArray.map((_, index) => {
                  const isCorrect = index === correctAnswer
                  const isSelected = selectedAnswer === index
                  const showResult = isAnswered
                  
                  return (
                    <button
                      key={index}
                      onClick={() => {
                        if (!isAnswered) {
                          setSelectedAnswers(prev => ({ ...prev, [questionId]: index }))
                          setShowExplanations(prev => ({ ...prev, [questionId]: true }))
                        }
                      }}
                      disabled={isAnswered}
                      className={`w-full p-4 rounded-lg border text-left transition-all ${
                        showResult && isCorrect
                          ? 'border-green-500 bg-green-50'
                          : showResult && isSelected && !isCorrect
                          ? 'border-red-500 bg-red-50'
                          : isAnswered
                          ? 'border-gray-200 bg-gray-50'
                          : 'border-gray-300 bg-white hover:border-[#1f2f4a] hover:bg-gray-50 cursor-pointer'
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <span className="font-bold text-gray-700 min-w-[30px] text-base">
                          {String.fromCharCode(65 + index)}.
                        </span>
                        <div className="flex-1 text-base">
                          {getOptionText(q, index)}
                        </div>
                        {showResult && isCorrect && (
                          <span className="text-green-600 font-bold whitespace-nowrap text-lg">✓</span>
                        )}
                        {showResult && isSelected && !isCorrect && (
                          <span className="text-red-600 font-bold whitespace-nowrap text-lg">✗</span>
                        )}
                      </div>
                    </button>
                  )
                })
              ) : (
                <div className="p-3 bg-yellow-50 border border-yellow-300 rounded-lg">
                  <p className="text-yellow-800 text-sm">⚠️ Options not available for this question</p>
                </div>
              )}
            </div>

            {showExplanation && (
              <div className={`border-l-4 p-4 rounded ${
                selectedAnswer === correctAnswer
                  ? 'bg-green-50 border-green-500'
                  : 'bg-red-50 border-red-500'
              }`}>
                <p className={`text-base font-semibold mb-2 ${
                  selectedAnswer === correctAnswer ? 'text-green-900' : 'text-red-900'
                }`}>
                  {selectedAnswer === correctAnswer ? '✅ Correct!' : '❌ Incorrect'}
                </p>
                <p className="text-base font-semibold text-gray-800 mb-2">
                  Correct Answer: {String.fromCharCode(65 + correctAnswer)}
                </p>
                <p className="text-base font-semibold text-gray-800 mb-2">Explanation:</p>
                <div className="text-base text-gray-700">
                  {getExplanationText(q)}
                </div>
              </div>
            )}
          </div>
        )
      })
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (() => {
        const pagesPerRow = 10
        const currentGroup = Math.ceil(currentPage / pagesPerRow)
        const startPage = (currentGroup - 1) * pagesPerRow + 1
        const endPage = Math.min(currentGroup * pagesPerRow, totalPages)
        const totalGroups = Math.ceil(totalPages / pagesPerRow)
        
        return (
          <div className="flex items-center justify-center gap-2 mt-4 pb-2">
            {/* Previous Group Arrow */}
            <button
              onClick={() => goToPage(Math.max(1, startPage - pagesPerRow))}
              disabled={currentGroup === 1}
              className={`w-8 h-8 rounded flex items-center justify-center font-bold transition-all ${
                currentGroup === 1
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-[#1f2f4a] text-white hover:bg-[#2a3f5f]'
              }`}
              title="Previous 10 Pages"
            >
              &lt;&lt;
            </button>

            {/* Page Numbers */}
            <div className="flex items-center gap-1">
              {[...Array(endPage - startPage + 1)].map((_, index) => {
                const page = startPage + index
                return (
                  <button
                    key={page}
                    onClick={() => goToPage(page)}
                    className={`w-8 h-8 rounded font-medium transition-all text-sm ${
                      currentPage === page
                        ? 'bg-[#1f2f4a] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {page}
                  </button>
                )
              })}
            </div>

            {/* Next Group Arrow */}
            <button
              onClick={() => goToPage(Math.min(totalPages, endPage + 1))}
              disabled={currentGroup === totalGroups}
              className={`w-8 h-8 rounded flex items-center justify-center font-bold transition-all ${
                currentGroup === totalGroups
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-[#1f2f4a] text-white hover:bg-[#2a3f5f]'
              }`}
              title="Next 10 Pages"
            >
              &gt;&gt;
            </button>
          </div>
        )
      })()}
    </div>
  )
}

function DescriptiveListComponent({ subject }) {
  const { displayMode } = useLanguage()
  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [aiAnswers, setAiAnswers] = useState({})
  const [loadingAiAnswers, setLoadingAiAnswers] = useState({})
  const [quickRevisions, setQuickRevisions] = useState({})
  const [loadingQuickRevisions, setLoadingQuickRevisions] = useState({})
  const questionsPerPage = 10

  // Subjects with backend data: fetch from backend; others: use local descriptiveData
  useEffect(() => {
    const backendSubjects = ['History', 'Modern History', 'Ancient History', 'Medieval History', 'Geography', 'Polity', 'Economy', 'Science', 'Environment', 'Current Affairs', 'CSAT', 'Maharashtra Geography', 'Maharashtra History', 'Marathi Language']
    if (backendSubjects.includes(subject)) {
      setLoading(true)
      setCurrentPage(1)
      // Fetch by selected subject - each subject has its own questions in backend
      const subjectToFetch = subject
      // Fetch ALL questions with high limit
      fetch(`${API_URL}/questions/descriptive?subject_name=${encodeURIComponent(subjectToFetch)}&limit=500`)
        .then((res) => res.ok ? res.json() : { questions: [] })
        .then((data) => {
          console.log(`📊 Fetched ${data.questions?.length || 0} questions for ${subject}`)
          setQuestions(data.questions || [])
        })
        .catch((err) => {
          console.error('Error fetching descriptive questions:', err)
          setQuestions([])
        })
        .finally(() => setLoading(false))
    } else {
      setQuestions(descriptiveData[subject] || [])
      setLoading(false)
      setCurrentPage(1)
    }
  }, [subject])

  const getQuestionText = (q) => {
    if (!q || !q.question) return ''
    const en = q.question_mr ? q.question : (q.question?.en ?? q.question)
    const mr = q.question_mr || (q.question?.mr ?? '')
    if (displayMode === 'mr') return mr || en
    if (displayMode === 'both' && mr) {
      return (
        <div className="space-y-1">
          <p>{en}</p>
          <p className="text-gray-600 text-base">{mr}</p>
        </div>
      )
    }
    return en
  }

  const getKeyPoints = (q) => {
    if (!q) return []
    const enArr = q.key_points?.en || q.keyPoints?.en || (Array.isArray(q.keyPoints) ? q.keyPoints : [])
    const mrArr = q.key_points?.mr || q.keyPoints?.mr || []
    if (displayMode === 'mr') return mrArr.length ? mrArr : enArr
    if (displayMode === 'both' && mrArr.length) {
      return enArr.map((e, i) => (
        <span key={i} className="block">
          <span>{e}</span>
          <span className="text-gray-600 text-sm block">{mrArr[i] || ''}</span>
        </span>
      ))
    }
    return enArr
  }

  const getSampleAnswer = (q) => {
    if (!q) return null
    const en = q.sample_answer || q.sampleAnswer?.en || q.sampleAnswer
    const mr = q.sample_answer_mr || q.sampleAnswer?.mr
    if (displayMode === 'mr') return mr || en
    if (displayMode === 'both' && mr) {
      return (
        <div className="space-y-2">
          <p>{en}</p>
          <p className="text-gray-600 text-sm">{mr}</p>
        </div>
      )
    }
    return en
  }

  const getTopicText = (q) => {
    if (!q) return ''
    if (q.topic_mr) return displayMode === 'mr' ? q.topic_mr : (q.topic || '')
    if (typeof q.topic === 'object' && q.topic?.en) return displayMode === 'mr' ? q.topic.mr : q.topic.en
    return q.topic || ''
  }

  // Format AI answer with proper structure (general purpose)
  const formatAiAnswer = (text) => {
    if (!text) return null;
    
    // Split by lines
    const lines = text.split('\n').filter(line => line.trim());
    
    return (
      <div className="space-y-3">
        {lines.map((line, index) => {
          let trimmedLine = line.trim();
          
          // Check if it's a numbered point (1. 2. etc)
          if (/^\d+\.\s/.test(trimmedLine)) {
            const [number, ...rest] = trimmedLine.split(/\.\s(.+)/);
            const content = rest.join('. ');
            // Remove ** from content and make it bold
            const formattedContent = content.split(/\*\*(.*?)\*\*/g).map((part, i) => 
              i % 2 === 1 ? <strong key={i} className="font-bold text-gray-900">{part}</strong> : part
            );
            return (
              <div key={index} className="flex items-start gap-2">
                <span className="font-bold text-purple-700 min-w-[24px]">{number}.</span>
                <span className="flex-1">{formattedContent}</span>
              </div>
            );
          }
          
          // Check if it's a bullet point (- or • or *)
          if (/^[-•*]\s/.test(trimmedLine)) {
            const content = trimmedLine.replace(/^[-•*]\s/, '');
            // Remove ** from content and make it bold
            const formattedContent = content.split(/\*\*(.*?)\*\*/g).map((part, i) => 
              i % 2 === 1 ? <strong key={i} className="font-bold text-gray-900">{part}</strong> : part
            );
            return (
              <div key={index} className="flex items-start gap-2 ml-4">
                <span className="text-purple-600 font-bold">•</span>
                <span className="flex-1">{formattedContent}</span>
              </div>
            );
          }
          
          // Check if it's a heading (all caps or ends with :)
          if (trimmedLine === trimmedLine.toUpperCase() || trimmedLine.endsWith(':')) {
            // Remove ** from headings
            const cleanHeading = trimmedLine.replace(/\*\*/g, '');
            return (
              <p key={index} className="font-bold text-purple-900 mt-2">
                {cleanHeading}
              </p>
            );
          }
          
          // Check for bold text between ** ** and convert to bold
          if (trimmedLine.includes('**')) {
            const parts = trimmedLine.split(/\*\*(.*?)\*\*/g);
            return (
              <p key={index} className="leading-relaxed">
                {parts.map((part, i) => 
                  i % 2 === 1 ? <strong key={i} className="font-bold text-gray-900">{part}</strong> : part
                )}
              </p>
            );
          }
          
          // Regular paragraph
          return (
            <p key={index} className="leading-relaxed">
              {trimmedLine}
            </p>
          );
        })}
      </div>
    );
  };

  // Format Quick Revision in simple, clean note-style (different from full answer)
  const formatQuickRevision = (text) => {
    if (!text) return null;

    const lines = text.split('\n').filter(line => line.trim());

    // Group by known section headings from quick-revision prompt
    const sections = [];
    let current = null;

    const pushCurrent = () => {
      if (current && current.lines.length) {
        sections.push(current);
      }
    };

    lines.forEach(raw => {
      const line = raw.trim();
      if (!line) return;

      // Detect headings (they usually come wrapped in **...**)
      const clean = line.replace(/\*\*/g, '');
      const upper = clean.toUpperCase();

      const isHeading =
        upper.startsWith('📚 TOPIC OVERVIEW') ||
        upper.startsWith('🎯 KEY CONCEPTS') ||
        upper.startsWith('📅 IMPORTANT FACTS') ||
        upper.startsWith('🧠 MEMORY TRICKS') ||
        upper.startsWith('📊 COMPARISON') ||
        upper.startsWith('⚡ QUICK SUMMARY');

      if (isHeading || clean.endsWith(':')) {
        pushCurrent();
        current = { title: clean.replace(/:$/, ''), lines: [] };
      } else {
        if (!current) {
          current = { title: 'Notes', lines: [] };
        }
        current.lines.push(line);
      }
    });
    pushCurrent();

    const renderBody = (sectionLines) => {
      // Use bullets as sent by backend, capped to 4 lines
      const items = sectionLines
        .map(l => l.replace(/^[\d•\-*]+\s*/, '').trim())
        .filter(Boolean)
        .slice(0, 4);

      return (
        <ul className="space-y-1">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-gray-800">
              <span className="mt-0.5 text-[10px] font-bold text-orange-600">{idx + 1}.</span>
              <span>
                {item.split(/\*\*(.*?)\*\*/g).map((part, i) =>
                  i % 2 === 1 ? (
                    <strong key={i} className="font-semibold text-gray-900">
                      {part}
                    </strong>
                  ) : (
                    part
                  )
                )}
              </span>
            </li>
          ))}
        </ul>
      );
    };

    // If we couldn't detect any structured sections, just show compact bullets
    if (!sections.length) {
      return (
        <div className="space-y-1">
          {renderBody(lines)}
        </div>
      );
    }

    // Build a map for diagram-style layout
    const normalizeTitle = (title) => title.toUpperCase().split(':')[0].trim();
    const sectionMap = {};
    sections.forEach((sec) => {
      const key = normalizeTitle(sec.title);
      if (!sectionMap[key]) sectionMap[key] = sec;
    });

    const centerKey = '📚 TOPIC OVERVIEW';
    const importantOrder = [
      '🎯 KEY CONCEPTS',
      '📅 IMPORTANT FACTS & DATES',
      '🧠 MEMORY TRICKS',
      '⚡ QUICK SUMMARY'
    ];

    const centerSection = sectionMap[centerKey];
    const sideSections = importantOrder
      .map(key => sectionMap[key])
      .filter(Boolean);

    return (
      <div className="space-y-3">
        {/* Center topic bubble */}
        {centerSection && (
          <div className="mx-auto max-w-xl text-center bg-orange-50 border border-orange-200 rounded-full px-4 py-3 shadow-sm">
            <p className="text-xs sm:text-sm font-semibold text-orange-900 mb-1">
              {centerSection.title}
            </p>
            <div className="text-xs sm:text-sm text-gray-800">
              {renderBody(centerSection.lines)}
            </div>
          </div>
        )}

        {/* Surrounding concept boxes – diagram-style grid (like simple mind-map) */}
        {sideSections.length > 0 && (
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {sideSections.map((section, index) => (
              <div
                key={index}
                className="bg-orange-50/60 rounded-md p-3 border border-orange-100 shadow-sm"
              >
                <p className="text-xs sm:text-sm font-semibold text-orange-900 mb-1">
                  {section.title}
                </p>
                {renderBody(section.lines)}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const handleAiAnswer = async (questionId, questionText) => {
    if (aiAnswers[questionId]) {
      // Toggle visibility if already fetched
      setAiAnswers(prev => ({
        ...prev,
        [questionId]: { ...prev[questionId], visible: !prev[questionId].visible }
      }));
      return;
    }

    setLoadingAiAnswers(prev => ({ ...prev, [questionId]: true }));

    try {
      const response = await axios.post(`${API_URL}/ai/instant-help`, {
        question: questionText
      });

      setAiAnswers(prev => ({
        ...prev,
        [questionId]: {
          answer: response.data.answer,
          visible: true
        }
      }));
    } catch (error) {
      console.error('Error fetching AI answer:', error);
      setAiAnswers(prev => ({
        ...prev,
        [questionId]: {
          answer: 'Sorry, could not fetch AI answer. Please try again.',
          visible: true,
          error: true
        }
      }));
    } finally {
      setLoadingAiAnswers(prev => ({ ...prev, [questionId]: false }));
    }
  }

  const handleQuickRevision = async (questionId, questionText) => {
    if (quickRevisions[questionId]) {
      // Toggle visibility if already fetched
      setQuickRevisions(prev => ({
        ...prev,
        [questionId]: { ...prev[questionId], visible: !prev[questionId].visible }
      }));
      return;
    }

    setLoadingQuickRevisions(prev => ({ ...prev, [questionId]: true }));

    try {
      const response = await axios.post(`${API_URL}/ai/quick-revision`, {
        question: questionText
      });

      setQuickRevisions(prev => ({
        ...prev,
        [questionId]: {
          content: response.data.content,
          visible: true
        }
      }));
    } catch (error) {
      console.error('Error fetching quick revision:', error);
      setQuickRevisions(prev => ({
        ...prev,
        [questionId]: {
          content: 'Sorry, could not fetch quick revision. Please try again.',
          visible: true,
          error: true
        }
      }));
    } finally {
      setLoadingQuickRevisions(prev => ({ ...prev, [questionId]: false }));
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12">
        <p className="text-gray-500">Loading descriptive questions...</p>
      </div>
    )
  }

  if (questions.length === 0) {
    return (
      <div className="bg-yellow-50 border-l-4 border-yellow-600 p-6 rounded">
        <p className="text-yellow-800">
          ⚠️ No descriptive questions available for {subject} yet.
        </p>
      </div>
    )
  }

  // Pagination calculations
  const totalPages = Math.ceil(questions.length / questionsPerPage)
  const startIndex = (currentPage - 1) * questionsPerPage
  const endIndex = startIndex + questionsPerPage
  const currentQuestions = questions.slice(startIndex, endIndex)

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Pagination component for descriptive
  const PaginationControls = () => {
    const pagesPerRow = 10
    const currentGroup = Math.ceil(currentPage / pagesPerRow)
    const startPage = (currentGroup - 1) * pagesPerRow + 1
    const endPage = Math.min(currentGroup * pagesPerRow, totalPages)
    const totalGroups = Math.ceil(totalPages / pagesPerRow)
    
    return (
      <div className="flex flex-col sm:flex-row items-center justify-center gap-2 mt-4 pb-2">
        {/* Previous Group Arrow */}
        <button
          onClick={() => goToPage(Math.max(1, startPage - pagesPerRow))}
          disabled={currentGroup === 1}
          className={`w-8 h-8 sm:w-9 sm:h-9 rounded flex items-center justify-center font-bold transition-all text-sm ${
            currentGroup === 1
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-[#1f2f4a] text-white hover:bg-[#2a3f5f]'
          }`}
          title="Previous 10 Pages"
        >
          &lt;&lt;
        </button>

        {/* Page Numbers - Scrollable on Mobile */}
        <div className="flex items-center gap-1 overflow-x-auto max-w-full px-2 sm:px-0">
          {[...Array(endPage - startPage + 1)].map((_, index) => {
            const page = startPage + index
            return (
              <button
                key={page}
                onClick={() => goToPage(page)}
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded font-medium transition-all text-xs sm:text-sm flex-shrink-0 ${
                  currentPage === page
                    ? 'bg-[#1f2f4a] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {page}
              </button>
            )
          })}
        </div>

        {/* Next Group Arrow */}
        <button
          onClick={() => goToPage(Math.min(totalPages, endPage + 1))}
          disabled={currentGroup === totalGroups}
          className={`w-8 h-8 sm:w-9 sm:h-9 rounded flex items-center justify-center font-bold transition-all text-sm ${
            currentGroup === totalGroups
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-[#1f2f4a] text-white hover:bg-[#2a3f5f]'
          }`}
          title="Next 10 Pages"
        >
          &gt;&gt;
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {/* Compact Pagination with Arrow Navigation */}
      <div className="bg-[#1f2f4a]/5 border-l-4 border-[#1f2f4a] p-2 sm:p-3 rounded flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <p className="text-[#1f2f4a] font-semibold text-xs sm:text-sm">
          Total Questions: <span className="font-bold">{questions.length}</span>
        </p>
        <div className="flex items-center gap-1 w-full sm:w-auto justify-end">
          {/* Previous Arrow */}
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className={`w-7 h-7 sm:w-8 sm:h-8 rounded flex items-center justify-center font-bold transition-all text-sm ${
              currentPage === 1
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-[#1f2f4a] text-white hover:bg-[#2a3f5f]'
            }`}
            title="Previous Page"
          >
            &lt;
          </button>
          
          {/* Current Page Number */}
          <div className="w-9 h-7 sm:w-10 sm:h-8 bg-white border-2 border-[#1f2f4a] text-[#1f2f4a] rounded flex items-center justify-center font-bold text-xs sm:text-sm">
            {currentPage}
          </div>
          
          {/* Next Arrow */}
          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`w-7 h-7 sm:w-8 sm:h-8 rounded flex items-center justify-center font-bold transition-all text-sm ${
              currentPage === totalPages
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-[#1f2f4a] text-white hover:bg-[#2a3f5f]'
            }`}
            title="Next Page"
          >
            &gt;
          </button>
        </div>
      </div>

      {currentQuestions.map((q, qIndex) => {
        const questionId = q.id || `${startIndex + qIndex}`;
        const questionTextForAI = typeof q.question === 'string' ? q.question : (q.question?.en || q.question_mr || '');
        
        return (
        <div key={q.id} className="border border-gray-200 rounded-lg p-3 sm:p-4 bg-white hover:shadow-md transition-shadow">
          {/* Mobile Layout - Stack Everything */}
          <div className="flex flex-col gap-3 sm:hidden">
            {/* Question Number & Text */}
            <div className="flex items-start gap-2">
              <span className="inline-block bg-[#1f2f4a] text-white text-sm font-bold px-2 py-1 rounded min-w-[32px] text-center flex-shrink-0">
                Q{startIndex + qIndex + 1}
              </span>
              <p className="text-base font-medium text-gray-900 flex-1">
                {getQuestionText(q)}
              </p>
            </div>
            
            {/* Buttons Row */}
            <div className="flex items-center gap-2">
              {/* AI Answer Button */}
              <button
                onClick={() => handleAiAnswer(questionId, questionTextForAI)}
                disabled={loadingAiAnswers[questionId]}
                className="flex-1 px-3 py-1.5 bg-gradient-to-r from-purple-500 to-blue-500 text-white text-sm font-semibold rounded hover:from-purple-600 hover:to-blue-600 transition-all shadow-sm disabled:opacity-50"
                title="Get AI Answer"
              >
                {loadingAiAnswers[questionId] ? '...' : 'Get Answer'}
              </button>
              
              {/* Quick Revise Button */}
              <button
                onClick={() => handleQuickRevision(questionId, questionTextForAI)}
                disabled={loadingQuickRevisions[questionId]}
                className="flex-1 px-3 py-1.5 bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-semibold rounded hover:from-orange-600 hover:to-red-600 transition-all shadow-sm disabled:opacity-50"
                title="Quick Revision"
              >
                {loadingQuickRevisions[questionId] ? '...' : 'Quick Revise'}
              </button>
            </div>
          </div>

          {/* Desktop Layout - Original Horizontal */}
          <div className="hidden sm:flex items-start gap-3 mb-3">
            {/* Question Number Badge - Left Side */}
            <span className="inline-block bg-[#1f2f4a] text-white text-sm font-bold px-2 py-1 rounded min-w-[32px] text-center">
              Q{startIndex + qIndex + 1}
            </span>
            
            {/* Question Text */}
            <div className="flex-1">
              <p className="text-lg font-medium text-gray-900">
                {getQuestionText(q)}
              </p>
            </div>
            
            {/* Buttons - Right Side */}
            <div className="flex items-center gap-2">
              {/* AI Answer Button */}
              <button
                onClick={() => handleAiAnswer(questionId, questionTextForAI)}
                disabled={loadingAiAnswers[questionId]}
                className="px-3 py-1 bg-gradient-to-r from-purple-500 to-blue-500 text-white text-sm font-semibold rounded hover:from-purple-600 hover:to-blue-600 transition-all shadow-sm disabled:opacity-50"
                title="Get AI Answer"
              >
                {loadingAiAnswers[questionId] ? '...' : 'Get Answer'}
              </button>
              
              {/* Quick Revise Button */}
              <button
                onClick={() => handleQuickRevision(questionId, questionTextForAI)}
                disabled={loadingQuickRevisions[questionId]}
                className="px-3 py-1 bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-semibold rounded hover:from-orange-600 hover:to-red-600 transition-all shadow-sm disabled:opacity-50"
                title="Quick Revision"
              >
                {loadingQuickRevisions[questionId] ? '...' : 'Quick Revise'}
              </button>
            </div>
          </div>

          <div className="bg-white border-l-4 border-blue-500 p-3 rounded-lg mb-3 mt-3 sm:mt-0 shadow-sm">
            <p className="text-sm sm:text-base font-semibold text-blue-900 mb-2">📌 Key Points:</p>
            <ul className="space-y-1.5">
              {getKeyPoints(q).map((point, index) => (
                <li key={index} className="text-sm sm:text-base text-gray-800 flex items-start">
                  <span className="mr-2 font-semibold flex-shrink-0">{index + 1}.</span>
                  <span className="flex-1">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {getSampleAnswer(q) && (
            <div className="bg-white border-l-4 border-green-500 p-3 rounded-lg shadow-sm">
              <p className="text-sm sm:text-base font-semibold text-green-900 mb-2">📝 Sample Answer:</p>
              <p className="text-sm sm:text-base text-gray-700 whitespace-pre-line leading-relaxed">{getSampleAnswer(q)}</p>
            </div>
          )}

          {/* AI Answer Section */}
          {aiAnswers[questionId]?.visible && (
            <div className={`mt-3 border-l-4 p-4 rounded-lg shadow-sm ${
              aiAnswers[questionId]?.error 
                ? 'bg-white border-red-500' 
                : 'bg-white border-purple-500'
            }`}>
              <p className="text-sm sm:text-base font-semibold text-purple-900 mb-3">AI Answer:</p>
              <div className="text-sm sm:text-base text-gray-700">
                {formatAiAnswer(aiAnswers[questionId].answer)}
              </div>
            </div>
          )}

          {/* Quick Revision Section */}
          {quickRevisions[questionId]?.visible && (
            <div className={`mt-3 border-l-4 p-4 rounded-lg shadow-sm ${
              quickRevisions[questionId]?.error 
                ? 'bg-white border-red-500' 
                : 'bg-white border-orange-500'
            }`}>
              <p className="text-sm sm:text-base font-semibold text-orange-900 mb-3">⚡ Quick Revision:</p>
              <div className="text-sm sm:text-base text-gray-700">
                {formatQuickRevision(quickRevisions[questionId].content)}
              </div>
            </div>
          )}
        </div>
      )})}

      {/* Pagination at Bottom */}
      {totalPages > 1 && <PaginationControls />}
    </div>
  )
}
