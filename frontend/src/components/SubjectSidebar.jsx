import { useState } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'

export default function SubjectSidebar({ subjects, selectedSubject, onSelectSubject }) {
  const [expandedSubjects, setExpandedSubjects] = useState({})

  const toggleSubject = (subjectName) => {
    setExpandedSubjects(prev => ({
      ...prev,
      [subjectName]: !prev[subjectName]
    }))
  }

  return (
    <div className="w-64 bg-[#1f2f4a] fixed left-0 top-0 bottom-0 overflow-y-auto hidden lg:block shadow-lg z-30 pt-16 scrollbar-hide">
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
      {/* Full Width White Header */}
      <div className="bg-white py-4 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center justify-center space-x-2">
          <span className="text-2xl">📚</span>
          <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wide">Subjects</h2>
        </div>
      </div>
      
      {/* Subject List */}
      <div className="p-4">
        <div className="space-y-1">
          {subjects.map((subject, index) => (
            <div key={subject.name}>
              {/* Main Subject Button */}
              <button
                onClick={() => {
                  if (subject.subTopics) {
                    toggleSubject(subject.name)
                  } else {
                    onSelectSubject(subject.name)
                  }
                }}
                className={`w-full text-left px-4 py-3 transition-all duration-200 ${
                  selectedSubject === subject.name && !subject.subTopics
                    ? 'bg-white/10 text-white font-bold border-l-4 border-white'
                    : 'text-white/90 hover:bg-white/5 font-semibold hover:text-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-xl">{subject.icon}</span>
                    <span className="text-base">{subject.name}</span>
                  </div>
                  {subject.subTopics && (
                    <span className="text-white/70">
                      {expandedSubjects[subject.name] ? (
                        <ChevronDown className="w-4 h-4" />
                      ) : (
                        <ChevronRight className="w-4 h-4" />
                      )}
                    </span>
                  )}
                </div>
              </button>

              {/* Sub-topics Dropdown */}
              {subject.subTopics && expandedSubjects[subject.name] && (
                <div className="ml-4 mt-1 space-y-1">
                  {subject.subTopics.map((subTopic) => (
                    <button
                      key={subTopic.name}
                      onClick={() => onSelectSubject(subTopic.name)}
                      className={`w-full text-left px-4 py-2 transition-all duration-200 text-sm ${
                        selectedSubject === subTopic.name
                          ? 'bg-white/10 text-white font-bold border-l-4 border-white/70'
                          : 'text-white/80 hover:bg-white/5 font-medium hover:text-white'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <span className="text-base">{subTopic.icon}</span>
                        <span>{subTopic.name}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
              
              {/* Divider */}
              {index < subjects.length - 1 && (
                <div className="my-2 border-t border-white/10"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
