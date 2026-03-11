import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { useLanguage } from '../context/LanguageContext';
import mpscPrelims2025 from '../data/previous-papers/mpsc/prelims-2025';
import mpscGroupBPrelims2025 from '../data/previous-papers/mpsc/group-b-prelims-2025';
import sscCGL2023 from '../data/previous-papers/ssc/cgl-2023';
import sscCGL2025Sep12 from '../data/previous-papers/ssc/cgl-2025-sep12-shift1';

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
    }
  },
  'ssc': {
    'cgl-2023': {
      title: 'SSC CGL 2023',
      questions: sscCGL2023,
      bilingual: false
    },
    'cgl-2025-sep12-shift1': {
      title: 'SSC CGL 2025 (12 Sep - Shift 1)',
      questions: sscCGL2025Sep12,
      bilingual: false
    }
  }
};

export default function PreviousPapers() {
  const { exam, paper } = useParams();
  const { displayMode } = useLanguage();
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showExplanations, setShowExplanations] = useState({});
  const [showInstructions, setShowInstructions] = useState(true);
  
  console.log('Exam:', exam, 'Paper:', paper);
  console.log('Paper Data:', paperData);
  
  const paperInfo = paperData[exam]?.[paper];
  
  console.log('Paper Info:', paperInfo);
  console.log('Questions:', paperInfo?.questions?.length);
  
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
      <Navbar />
      
      <div className="container mx-auto px-4 py-6">
        {/* Paper Header - Actual Paper Style */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-4 border-2 border-gray-300">
          <div className="text-center border-b-2 border-gray-300 pb-4 mb-4">
            <h1 className="text-2xl font-bold text-[#1f2f4a] mb-2">{title}</h1>
            {examInfo && (
              <>
                <p className="text-lg text-gray-800 mb-1">{examInfo.titleMr}</p>
                <div className="flex justify-center gap-6 mt-3 text-sm">
                  <span className="font-semibold">परीक्षा दि. {examInfo.examDateMr}</span>
                  <span className="font-semibold">Booklet: {examInfo.bookletCode}</span>
                  <span className="font-semibold">प्रश्नपुस्तिका क्रमांक: {examInfo.bookletNumber}</span>
                </div>
              </>
            )}
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="text-center p-2 bg-gray-50 rounded">
              <p className="font-bold text-gray-700">एकूण प्रश्न / Total Questions</p>
              <p className="text-xl font-bold text-[#1f2f4a]">{examInfo?.totalQuestions || questions.length}</p>
            </div>
            <div className="text-center p-2 bg-gray-50 rounded">
              <p className="font-bold text-gray-700">एकूण गुण / Total Marks</p>
              <p className="text-xl font-bold text-[#1f2f4a]">{examInfo?.totalMarks || 100}</p>
            </div>
          </div>
          {examInfo && (
            <div className="mt-3 text-center text-sm">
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
            
            return (
              <div key={questionId} className="border-2 border-gray-300 rounded-lg p-5 bg-white shadow-sm">
                {/* Question Header - Paper Style */}
                <div className="flex items-start gap-3 mb-4 pb-3 border-b border-gray-200">
                  <span className="inline-block bg-[#1f2f4a] text-white text-sm font-bold px-3 py-1.5 rounded min-w-[50px] text-center">
                    Q{index + 1}
                  </span>
                  <div className="flex-1">
                    <div className="text-base leading-relaxed whitespace-pre-line">
                      {getQuestionText(q)}
                    </div>
                    {/* Question Image Display */}
                    {q.questionImage && (
                      <div className="mt-4 flex justify-center">
                        <img 
                          src={q.questionImage} 
                          alt={`Question ${index + 1} diagram`}
                          className="w-full max-w-3xl h-auto border-2 border-gray-300 rounded-lg shadow-sm"
                          onError={(e) => {
                            e.target.style.display = 'none';
                            console.error('Failed to load image:', q.questionImage);
                          }}
                        />
                      </div>
                    )}
                  </div>
                  {q.marks && (
                    <span className="text-sm bg-blue-100 text-blue-800 font-semibold px-3 py-1 rounded whitespace-nowrap">
                      M
                    </span>
                  )}
                </div>

                {/* Options - Paper Style */}
                <div className="space-y-2 mb-4">
                  {optionsArray.map((_, optIndex) => {
                    const isCorrect = optIndex === (q.correctAnswer - 1); // Adjust for 1-based indexing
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
                          <div className="flex-1 text-sm">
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
                    selectedAnswer === q.correctAnswer
                      ? 'bg-green-50 border-green-500'
                      : 'bg-red-50 border-red-500'
                  }`}>
                    <p className={`text-xs font-semibold mb-1 ${
                      selectedAnswer === q.correctAnswer ? 'text-green-900' : 'text-red-900'
                    }`}>
                      {selectedAnswer === q.correctAnswer ? '✅ Correct!' : '❌ Incorrect'} • Answer: {String.fromCharCode(65 + q.correctAnswer)}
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
