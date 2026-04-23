import { useState } from 'react'
import Navbar from '../components/Navbar'
import { Sparkles, Send, Loader2 } from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1'

export default function InstantHelp() {
  const [question, setQuestion] = useState('')
  const [loading, setLoading] = useState(false)
  const [answer, setAnswer] = useState(null)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!question.trim()) {
      setError('Please enter a question')
      return
    }

    setLoading(true)
    setError('')
    setAnswer(null)

    try {
      const response = await fetch(`${API_URL}/ai/instant-help`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          question: question.trim()
        })
      })

      if (!response.ok) {
        throw new Error('Failed to get answer')
      }

      const data = await response.json()
      setAnswer(data)
    } catch (err) {
      setError('Failed to get answer. Please try again.')
      console.error('Error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-[#1f2f4a]" />
            <h1 className="text-3xl sm:text-5xl font-bold text-[#1f2f4a]">Instant Help</h1>
          </div>
          <p className="text-lg text-gray-600">
            Ask any question and get instant AI-powered answers
          </p>
        </div>

        {/* Question Input */}
        <form onSubmit={handleSubmit} className="mb-8">
          <div className="relative">
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Type or paste your question here...&#10;&#10;Examples:&#10;• What is the capital of India?&#10;• Explain the Non-Cooperation Movement&#10;• Who founded the Arya Samaj?"
              className="w-full h-48 px-6 py-4 text-lg border-2 border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#1f2f4a] focus:border-transparent resize-none shadow-sm"
            />
          </div>
          
          {error && (
            <p className="mt-3 text-sm text-red-600">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-6 w-full bg-[#1f2f4a] text-white py-4 px-8 rounded-2xl text-lg font-medium hover:bg-[#2a3f5f] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-lg"
          >
            {loading ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                Getting Answer...
              </>
            ) : (
              <>
                <Sparkles className="w-6 h-6" />
                Get Instant Answer
              </>
            )}
          </button>
        </form>

        {/* Answer Display */}
        {answer && (
          <div className="border-2 border-[#1f2f4a] rounded-2xl p-8 shadow-lg">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-6 h-6 text-[#1f2f4a]" />
              <h2 className="text-2xl font-bold text-[#1f2f4a]">Answer</h2>
            </div>

            <div className="prose max-w-none">
              <div className="text-gray-800 text-lg leading-relaxed whitespace-pre-line">
                {answer.answer || answer.explanation}
              </div>

              {answer.key_points && answer.key_points.length > 0 && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <p className="font-semibold text-[#1f2f4a] mb-3">Key Points:</p>
                  <ul className="space-y-2">
                    {answer.key_points.map((point, index) => (
                      <li key={index} className="text-gray-700 flex items-start">
                        <span className="text-[#1f2f4a] font-bold mr-2">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {answer.word_count && (
                <div className="mt-4 text-sm text-gray-500">
                  Word count: {answer.word_count}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
