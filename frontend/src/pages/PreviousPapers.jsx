import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '../components/Navbar';
import { useLanguage } from '../context/LanguageContext';
import mpscCivilServicesPrelims2025Paper1 from '../data/previous-papers/mpsc/civil-services-prelims-2025-paper1';
import mpscPrelims2025 from '../data/previous-papers/mpsc/prelims-2025';
import mpscGroupBPrelims2025 from '../data/previous-papers/mpsc/group-b-prelims-2025';

const paperData = {
  'mpsc': {
    'prelims-2025': {
      title: 'MPSC Prelims 2025',
      questions: mpscPrelims2025.questions,
      examInfo: mpscPrelims2025.examInfo,
      instructions: {
        mr: mpscPrelims2025.instructions.marathi,
        en: mpscPrelims2025.instructions.english,
        warning: mpscPrelims2025.instructions.warning
      },
      bilingual: true
    },
    'group-b-prelims-2025': {
      title: 'MPSC Group-B Prelims 2025',
      questions: mpscGroupBPrelims2025.questions,
      examInfo: mpscGroupBPrelims2025.examInfo,
      instructions: {
        mr: mpscGroupBPrelims2025.instructions.marathi,
        en: mpscGroupBPrelims2025.instructions.english,
        warning: mpscGroupBPrelims2025.instructions.warning
      },
      bilingual: true
    },
    'civil-services-prelims-2025-paper1': {
      title: 'MPSC Civil Services Prelims 2025 - Paper 1',
      questions: mpscCivilServicesPrelims2025Paper1.questions,
      examInfo: mpscCivilServicesPrelims2025Paper1.examInfo,
      instructions: mpscCivilServicesPrelims2025Paper1.instructions
        ? {
            mr: mpscCivilServicesPrelims2025Paper1.instructions.marathi,
            en: mpscCivilServicesPrelims2025Paper1.instructions.english,
            warning: mpscCivilServicesPrelims2025Paper1.instructions.warning,
          }
        : null,
      bilingual: true
    },
  },
};

export default function PreviousPapers() {
  const { exam, paper } = useParams();
  const { displayMode } = useLanguage();
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showExplanations, setShowExplanations] = useState({});
  const [showInstructions, setShowInstructions] = useState(true);

  // Block copy/cut/selectall on this page
  useEffect(() => {
    const block = (e) => e.preventDefault();
    const blockKeys = (e) => {
      if ((e.ctrlKey || e.metaKey) && ['c', 'x', 'a', 'u'].includes(e.key.toLowerCase())) {
        e.preventDefault();
      }
    };
    document.addEventListener('copy', block);
    document.addEventListener('cut', block);
    document.addEventListener('selectstart', block);
    document.addEventListener('keydown', blockKeys);
    return () => {
      document.removeEventListener('copy', block);
      document.removeEventListener('cut', block);
      document.removeEventListener('selectstart', block);
      document.removeEventListener('keydown', blockKeys);
    };
  }, []);

  const paperInfo = paperData[exam]?.[paper];

  if (!paperInfo) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded">
            <p className="text-red-800">Paper not found! Exam: {exam}, Paper: {paper}</p>
            <p className="text-red-600 mt-2">Available exams: {JSON.stringify(Object.keys(paperData))}</p>
          </div>
        </div>
      </div>
    );
  }

  const { title, questions, bilingual, examInfo, instructions } = paperInfo;

  const getQuestionText = (q) => {
    // Always show both languages for MPSC papers (actual paper format)
    if (q.questionMr && q.questionEn) {
      return (
        <div className="space-y-2">
          <p className="text-gray-900">{q.questionEn}</p>
          <p className="text-gray-700 leading-relaxed">{q.questionMr}</p>
          {q.questionImage && (
            <img
              src={q.questionImage}
              alt={`Question ${q.id} diagram`}
              className="mt-2 max-w-full rounded border border-gray-200"
            />
          )}
        </div>
      );
    }
    
    // Old format fallback
    if (q.question?.en && q.question?.mr) {
      return (
        <div className="space-y-2">
          <p className="text-gray-900">{q.question.en}</p>
          <p className="text-gray-700 leading-relaxed">{q.question.mr}</p>
        </div>
      );
    }
    
    return q.question || q.questionEn || q.questionMr;
  };

  const getOptionText = (q, index) => {
    // Always show both languages for MPSC papers (actual paper format)
    if (q.options && q.options[index]?.textMr && q.options[index]?.textEn) {
      const option = q.options[index];
      return (
        <div className="space-y-1">
          <div className="text-gray-900">{option.textEn}</div>
          <div className="text-sm text-gray-700">{option.textMr}</div>
        </div>
      );
    }
    
    // Old format fallback
    if (q.options?.en && q.options?.mr) {
      return (
        <div className="space-y-1">
          <div className="text-gray-900">{q.options.en[index]}</div>
          <div className="text-sm text-gray-700">{q.options.mr[index]}</div>
        </div>
      );
    }
    
    return q.options[index];
  };

  const getExplanationText = (q) => {
    if (!bilingual || !q.explanation?.en) return q.explanation;
    
    if (displayMode === 'en') return q.explanation.en;
    if (displayMode === 'mr') return q.explanation.mr;
    return (
      <div className="space-y-2">
        <p>{q.explanation.en}</p>
        <p className="text-gray-600">{q.explanation.mr}</p>
      </div>
    );
  };

  const getOptionsArray = (q) => {
    // New format (2025): array of objects
    if (q.options && Array.isArray(q.options) && q.options[0]?.textEn) {
      return q.options;
    }
    // Old format (2023): q.options.en array
    if (bilingual && q.options?.en) return q.options.en;
    return q.options || [];
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>{title} | Abhyas - MPSC Previous Year Papers</title>
        <meta name="description" content={`Solve ${title} questions online with answers and explanations in Marathi and English. Free MPSC previous year paper practice on Abhyas.`} />
        <meta name="keywords" content={`${title}, MPSC previous papers, MPSC question paper 2025, Maharashtra Civil Services exam paper, MPSC prelims 2025, MPSC previous year questions with answers, MPSC solved papers, MPSC paper solution, MPSC answer key, MPSC question paper Marathi English, Maharashtra Rajyaseva previous papers, MPSC Civil Services prelims paper 1, MPSC Civil Services prelims paper 2, MPSC Group B previous papers, MPSC PSI STI ASO previous papers, MPSC 2025 question paper, MPSC 2024 question paper, MPSC official question paper, MPSC exam paper with solutions, महाराष्ट्र लोकसेवा आयोग प्रश्नपत्रिका, MPSC जुने प्रश्नपत्र, राज्यसेवा प्रश्नपत्रिका उत्तरे`} />
        <link rel="canonical" href={`https://abhyas.in/previous-papers/${exam}/${paper}`} />
      </Helmet>
      <Navbar />
      
      <div className="container mx-auto px-4 py-6">
        {/* Source Attribution Banner for MPSC papers */}
        {exam === 'mpsc' && (
          <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-4 mb-4 text-center">
            <p className="text-sm font-semibold text-blue-900">
              📋 Source: Maharashtra Public Service Commission (MPSC) — Official Question Paper
            </p>
            <p className="text-xs text-blue-700 mt-1">
              © महाराष्ट्र लोकसेवा आयोग | Questions reproduced from official MPSC exam papers for educational/practice purposes only.
            </p>
            <a
              href="https://mpsc.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-blue-600 underline mt-1 inline-block hover:text-blue-800"
            >
              mpsc.gov.in
            </a>
          </div>
        )}

        {/* Paper Header - Actual Paper Style */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-4 border-2 border-gray-300">
          <div className="text-center border-b-2 border-gray-300 pb-4 mb-4">
            <h1 className="text-lg sm:text-2xl font-bold text-[#1f2f4a] mb-2">{title}</h1>
            {examInfo && (
              <>
                <p className="text-sm sm:text-lg text-gray-800 mb-1">{examInfo.titleMr}</p>
                <div className="flex flex-wrap justify-center gap-2 sm:gap-6 mt-3 text-xs sm:text-sm">
                  <span className="font-semibold">परीक्षा दि. {examInfo.examDateMr}</span>
                  <span className="font-semibold">Booklet: {examInfo.bookletCode}</span>
                  <span className="font-semibold">क्रमांक: {examInfo.bookletNumber}</span>
                </div>
              </>
            )}
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="text-center p-2 bg-gray-50 rounded">
              <p className="font-bold text-gray-700 text-xs sm:text-sm">एकूण प्रश्न / Total Questions</p>
              <p className="text-lg sm:text-xl font-bold text-[#1f2f4a]">{examInfo?.totalQuestions || questions.length}</p>
            </div>
            <div className="text-center p-2 bg-gray-50 rounded">
              <p className="font-bold text-gray-700 text-xs sm:text-sm">एकूण गुण / Total Marks</p>
              <p className="text-lg sm:text-xl font-bold text-[#1f2f4a]">{examInfo?.totalMarks || 100}</p>
            </div>
          </div>
          {examInfo && (
            <div className="mt-3 text-center text-xs sm:text-sm">
              <p className="font-semibold text-gray-700">{examInfo.paperTypeMr} / {examInfo.paperType}</p>
              <p className="text-gray-600 mt-1">वेळ: {examInfo.durationMr} / Time: {examInfo.duration}</p>
            </div>
          )}
        </div>

        {/* Instructions Section - Actual Paper Style */}
        {instructions && (
          <div className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-5 mb-4">
            <button
              onClick={() => setShowInstructions(!showInstructions)}
              className="flex items-center justify-between w-full text-left"
            >
              <h2 className="text-xl font-bold text-gray-900">
                सूचना / INSTRUCTIONS
              </h2>
              <span className="text-gray-700 text-2xl font-bold">{showInstructions ? '−' : '+'}</span>
            </button>
            
            {showInstructions && (
              <div className="mt-4 space-y-4">
                {instructions.mr.map((instruction, index) => (
                  <div key={index} className="bg-white p-3 rounded border border-yellow-300">
                    <div className="flex gap-3 mb-2">
                      <span className="font-bold text-gray-900 min-w-[30px]">({index + 1})</span>
                      <p className="text-sm text-gray-800 leading-relaxed">{instruction}</p>
                    </div>
                    {instructions.en[index] && (
                      <div className="flex gap-3 mt-2 pt-2 border-t border-gray-200">
                        <span className="font-bold text-gray-700 min-w-[30px]">({index + 1})</span>
                        <p className="text-xs text-gray-600 leading-relaxed">{instructions.en[index]}</p>
                      </div>
                    )}
                  </div>
                ))}
                
                {instructions.warning && (
                  <div className="mt-4 bg-red-50 border-2 border-red-400 p-4 rounded">
                    <p className="font-bold text-red-900 mb-3 text-lg">⚠️ ताकीद / WARNING</p>
                    <p className="text-sm text-gray-800 mb-3 leading-relaxed">{instructions.warning.mr}</p>
                    <p className="text-xs text-gray-600 leading-relaxed">{instructions.warning.en}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Questions */}
        <div className="space-y-4">
          {questions.map((q, index) => {
            const questionId = q.id;
            const selectedAnswer = selectedAnswers[questionId];
            const showExplanation = showExplanations[questionId];
            const isAnswered = selectedAnswer !== undefined;
            const optionsArray = getOptionsArray(q);
            // Calculate correctIdx once at question level (not inside options map)
            const correctIdx = q.correctAnswer > optionsArray.length - 1 ? q.correctAnswer - 1 : q.correctAnswer;
            return (
              <div
                key={questionId}
                className="no-copy border-2 border-gray-300 rounded-lg p-3 sm:p-5 bg-white shadow-sm"
                style={{ userSelect: 'none', WebkitUserSelect: 'none' }}
                onCopy={(e) => e.preventDefault()}
                onCut={(e) => e.preventDefault()}
                onContextMenu={(e) => e.preventDefault()}
                onKeyDown={(e) => {
                  if ((e.ctrlKey || e.metaKey) && (e.key === 'c' || e.key === 'a' || e.key === 'x')) {
                    e.preventDefault();
                  }
                }}
              >
                {/* Question Header - Paper Style */}
                <div className="flex items-start gap-2 mb-3 pb-3 border-b border-gray-200">
                  <span className="inline-block bg-[#1f2f4a] text-white text-xs sm:text-sm font-bold px-2 py-1 rounded min-w-[40px] sm:min-w-[50px] text-center flex-shrink-0">
                    Q{index + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm sm:text-base leading-relaxed whitespace-pre-line break-words">
                      {getQuestionText(q)}
                    </div>
                    {/* Question Image Display */}
                    {q.questionImage && (
                      <div className="mt-3 flex justify-center">
                        <img
                          src={q.questionImage}
                          alt={`Question ${index + 1} diagram`}
                          className="w-full max-w-lg h-auto border-2 border-gray-300 rounded-lg shadow-sm"
                          onError={(e) => {
                            e.target.style.display = 'none';
                          }}
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Options - Paper Style */}
                <div className="space-y-2 mb-4">
                  {optionsArray.map((_, optIndex) => {
                    const isCorrect = optIndex === correctIdx;
                    const isSelected = selectedAnswer === optIndex;
                    const showResult = isAnswered;
                    const optionLabel = ['A', 'B', 'C', 'D'][optIndex];
                    
                    return (
                      <button
                        key={optIndex}
                        onClick={() => {
                          if (!isAnswered) {
                            setSelectedAnswers(prev => ({ ...prev, [questionId]: optIndex }));
                            setShowExplanations(prev => ({ ...prev, [questionId]: true }));
                          }
                        }}
                        disabled={isAnswered}
                        className={`w-full p-3 rounded-lg border-2 text-left transition-all ${
                          showResult && isCorrect
                            ? 'border-green-500 bg-green-50'
                            : showResult && isSelected && !isCorrect
                            ? 'border-red-500 bg-red-50'
                            : isAnswered
                            ? 'border-gray-200 bg-gray-50'
                            : 'border-gray-300 bg-white hover:border-[#1f2f4a] hover:bg-blue-50 cursor-pointer'
                        }`}
                      >
                        <div className="flex items-start space-x-3">
                          <span className="font-bold text-gray-900 min-w-[30px] text-base">
                            {optionLabel}.
                          </span>
                          <div className="flex-1 text-xs sm:text-sm">
                            {getOptionText(q, optIndex)}
                          </div>
                          {showResult && isCorrect && (
                            <span className="text-green-600 font-bold text-lg">✓</span>
                          )}
                          {showResult && isSelected && !isCorrect && (
                            <span className="text-red-600 font-bold text-lg">✗</span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Explanation */}
                {showExplanation && (
                  <div className={`border-l-4 p-3 rounded ${
                    selectedAnswer === correctIdx
                      ? 'bg-green-50 border-green-500'
                      : 'bg-red-50 border-red-500'
                  }`}>
                    <p className={`text-xs font-semibold mb-1 ${
                      selectedAnswer === correctIdx ? 'text-green-900' : 'text-red-900'
                    }`}>
                      {selectedAnswer === correctIdx ? '✅ Correct!' : '❌ Incorrect'} • Answer: {String.fromCharCode(65 + correctIdx)}
                    </p>
                    <p className="text-xs font-semibold text-gray-800 mb-1">Explanation:</p>
                    <div className="text-xs text-gray-700">
                      {getExplanationText(q)}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
