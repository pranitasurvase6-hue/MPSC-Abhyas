import { Link } from 'react-router-dom'
import { BookOpen, Menu, Languages, ChevronDown, Sparkles, FileText } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { useState } from 'react'
import logo from '../assets/images/logo.png'
import sidelogo2 from '../assets/images/sidelogo2.png'
import './Navbar.css'

export default function Navbar() {
  const { displayMode, setDisplayMode } = useLanguage()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [langDropdownOpen, setLangDropdownOpen] = useState(false)
  const [papersDropdownOpen, setPapersDropdownOpen] = useState(false)
  const [expandedExam, setExpandedExam] = useState(null) // Track which exam is expanded

  const getLanguageLabel = () => {
    if (displayMode === 'both') return 'EN + मराठी'
    if (displayMode === 'en') return 'English'
    return 'मराठी'
  }

  return (
    <header className="bg-white shadow-md sticky top-0 z-50 border-b-2 border-[#1f2f4a]">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img 
              src={sidelogo2} 
              alt="Abhyas" 
              className="h-52 lg:h-56 object-contain -mt-20 mix-blend-multiply"
              style={{ marginBottom: '-6.5rem' }}
            />
          </Link>

          {/* Previous Logo with Text - Commented */}
          {/* <Link to="/" className="flex items-center space-x-3">
            <img 
              src={logo} 
              alt="Abhyas Logo" 
              className="h-18 w-18 lg:h-20 lg:w-20 object-contain -my-3"
            />
            <div className="flex flex-col">
              <h1 className="abhyas-logo">ABHYAS</h1>
              <p className="abhyas-tagline">"WHERE PRACTICE MEETS SUCCESS"</p>
            </div>
          </Link> */}
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-4">
            <Link to="/practice-hub">
              <button className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                <BookOpen className="w-4 h-4" />
                <span>Practice Hub</span>
              </button>
            </Link>

            {/* Previous Year Papers Dropdown */}
            <div className="relative group">
              <button
                onClick={() => setPapersDropdownOpen(!papersDropdownOpen)}
                className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>Previous Year Papers</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              
              {papersDropdownOpen && (
                <div className="absolute left-0 mt-2 w-72 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50 max-h-[80vh] overflow-y-auto">
                  
                  {/* MPSC - Click to expand */}
                  <div>
                    <button
                      onClick={() => setExpandedExam(expandedExam === 'MPSC' ? null : 'MPSC')}
                      className="w-full px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-blue-50 flex items-center justify-between"
                    >
                      <span>📚 MPSC</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${expandedExam === 'MPSC' ? 'rotate-180' : ''}`} />
                    </button>
                    {expandedExam === 'MPSC' && (
                      <div className="bg-blue-50 py-1">
                        <Link to="/previous-papers/mpsc/prelims-2025" onClick={() => setPapersDropdownOpen(false)}>
                          <button className="w-full text-left px-8 py-2 hover:bg-blue-100 text-sm">
                            <div className="font-medium text-gray-700">Prelims 2025</div>
                            <div className="text-xs text-gray-500">100 Questions</div>
                          </button>
                        </Link>
                        <Link to="/previous-papers/mpsc/group-b-prelims-2025" onClick={() => setPapersDropdownOpen(false)}>
                          <button className="w-full text-left px-8 py-2 hover:bg-blue-100 text-sm">
                            <div className="font-medium text-gray-700">Group-B Prelims 2025</div>
                            <div className="text-xs text-gray-500">100 Questions</div>
                          </button>
                        </Link>
                      </div>
                    )}
                  </div>
                  
                  <div className="border-t border-gray-200 my-1"></div>
                  
                  {/* SSC */}
                  <div>
                    <button
                      onClick={() => setExpandedExam(expandedExam === 'SSC' ? null : 'SSC')}
                      className="w-full px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-green-50 flex items-center justify-between"
                    >
                      <span>📝 SSC</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${expandedExam === 'SSC' ? 'rotate-180' : ''}`} />
                    </button>
                    {expandedExam === 'SSC' && (
                      <div className="bg-green-50 py-1">
                        <Link to="/previous-papers/ssc/cgl-2025-sep12-shift1" onClick={() => setPapersDropdownOpen(false)}>
                          <button className="w-full text-left px-8 py-2 hover:bg-green-100 text-sm">
                            <div className="font-medium text-gray-700">CGL 2025 (12 Sep - Shift 1)</div>
                            <div className="text-xs text-gray-500">30 Questions</div>
                          </button>
                        </Link>
                        <Link to="/previous-papers/ssc/cgl-2023" onClick={() => setPapersDropdownOpen(false)}>
                          <button className="w-full text-left px-8 py-2 hover:bg-green-100 text-sm">
                            <div className="font-medium text-gray-700">CGL 2023</div>
                            <div className="text-xs text-gray-500">10 Questions</div>
                          </button>
                        </Link>
                        <Link to="/previous-papers/ssc/chsl-2023" onClick={() => setPapersDropdownOpen(false)}>
                          <button className="w-full text-left px-8 py-2 hover:bg-green-100 text-sm">
                            <div className="font-medium text-gray-700">CHSL 2023</div>
                            <div className="text-xs text-gray-500">5 Questions</div>
                          </button>
                        </Link>
                      </div>
                    )}
                  </div>
                  
                  <div className="border-t border-gray-200 my-1"></div>
                  
                  {/* RRB */}
                  <div>
                    <button
                      onClick={() => setExpandedExam(expandedExam === 'RRB' ? null : 'RRB')}
                      className="w-full px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-orange-50 flex items-center justify-between"
                    >
                      <span>🚂 RRB</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${expandedExam === 'RRB' ? 'rotate-180' : ''}`} />
                    </button>
                    {expandedExam === 'RRB' && (
                      <div className="bg-orange-50 py-1">
                        <div className="px-8 py-4 text-center text-sm text-gray-400">Coming soon...</div>
                      </div>
                    )}
                  </div>
                  
                  <div className="border-t border-gray-200 my-1"></div>
                  
                  {/* Banking */}
                  <div>
                    <button
                      onClick={() => setExpandedExam(expandedExam === 'Banking' ? null : 'Banking')}
                      className="w-full px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-purple-50 flex items-center justify-between"
                    >
                      <span>🏦 Banking</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${expandedExam === 'Banking' ? 'rotate-180' : ''}`} />
                    </button>
                    {expandedExam === 'Banking' && (
                      <div className="bg-purple-50 py-1">
                        <div className="px-8 py-4 text-center text-sm text-gray-400">Coming soon...</div>
                      </div>
                    )}
                  </div>
                  
                  <div className="border-t border-gray-200 my-1"></div>
                  
                  {/* UPSC */}
                  <div>
                    <button
                      onClick={() => setExpandedExam(expandedExam === 'UPSC' ? null : 'UPSC')}
                      className="w-full px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-red-50 flex items-center justify-between"
                    >
                      <span>🎓 UPSC</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${expandedExam === 'UPSC' ? 'rotate-180' : ''}`} />
                    </button>
                    {expandedExam === 'UPSC' && (
                      <div className="bg-red-50 py-1">
                        <div className="px-8 py-4 text-center text-sm text-gray-400">Coming soon...</div>
                      </div>
                    )}
                  </div>
                  
                </div>
              )}
            </div>

            <Link to="/instant-help">
              <button className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                <Sparkles className="w-4 h-4" />
                <span>Instant Help</span>
              </button>
            </Link>

            {/* Language Dropdown */}
            <div className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center space-x-2 px-4 py-2 bg-[#1f2f4a] text-white rounded-lg hover:bg-[#2a3f5f] transition-colors"
              >
                <Languages className="w-4 h-4" />
                <span className="text-sm font-medium">{getLanguageLabel()}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              
              {langDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
                  <button
                    onClick={() => { setDisplayMode('en'); setLangDropdownOpen(false); }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors"
                  >
                    English
                  </button>
                  <button
                    onClick={() => { setDisplayMode('mr'); setLangDropdownOpen(false); }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors"
                  >
                    मराठी
                  </button>
                  <button
                    onClick={() => { setDisplayMode('both'); setLangDropdownOpen(false); }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors"
                  >
                    EN + मराठी
                  </button>
                </div>
              )}
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-700 p-2"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-2">
            <Link to="/practice-hub" onClick={() => setMobileMenuOpen(false)}>
              <button className="w-full flex items-center space-x-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                <BookOpen className="w-4 h-4" />
                <span>Practice Hub</span>
              </button>
            </Link>

            {/* Previous Year Papers Dropdown Mobile */}
            <div className="w-full">
              <button
                onClick={() => setPapersDropdownOpen(!papersDropdownOpen)}
                className="w-full flex items-center space-x-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>Previous Year Papers</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              
              {papersDropdownOpen && (
                <div className="mt-2 bg-white rounded-lg border border-gray-200 overflow-hidden">
                  
                  {/* MPSC Section */}
                  <div className="px-3 py-2 text-sm font-bold text-[#1f2f4a] bg-blue-50 border-l-4 border-[#1f2f4a]">
                    📚 MPSC
                  </div>
                  <Link to="/previous-papers/mpsc/prelims-2025" onClick={() => { setPapersDropdownOpen(false); setMobileMenuOpen(false); }}>
                    <button className="w-full text-left px-6 py-2 hover:bg-blue-50 transition-colors text-sm text-gray-700">
                      • Prelims 2025 (100 Qs)
                    </button>
                  </Link>
                  <Link to="/previous-papers/mpsc/group-b-prelims-2025" onClick={() => { setPapersDropdownOpen(false); setMobileMenuOpen(false); }}>
                    <button className="w-full text-left px-6 py-2 hover:bg-blue-50 transition-colors text-sm text-gray-700 border-b border-gray-200">
                      • Group-B Prelims 2025 (100 Qs)
                    </button>
                  </Link>
                  
                  {/* SSC Section */}
                  <div className="px-3 py-2 text-sm font-bold text-[#1f2f4a] bg-green-50 border-l-4 border-green-600">
                    📝 SSC
                  </div>
                  <Link to="/previous-papers/ssc/cgl-2025-sep12-shift1" onClick={() => { setPapersDropdownOpen(false); setMobileMenuOpen(false); }}>
                    <button className="w-full text-left px-6 py-2 hover:bg-green-50 transition-colors text-sm text-gray-700">
                      • CGL 2025 (12 Sep - Shift 1) - 30 Qs
                    </button>
                  </Link>
                  <Link to="/previous-papers/ssc/cgl-2023" onClick={() => { setPapersDropdownOpen(false); setMobileMenuOpen(false); }}>
                    <button className="w-full text-left px-6 py-2 hover:bg-green-50 transition-colors text-sm text-gray-700">
                      • CGL 2023 (10 Qs)
                    </button>
                  </Link>
                  <Link to="/previous-papers/ssc/chsl-2023" onClick={() => { setPapersDropdownOpen(false); setMobileMenuOpen(false); }}>
                    <button className="w-full text-left px-6 py-2 hover:bg-green-50 transition-colors text-sm text-gray-700 border-b border-gray-200">
                      • CHSL 2023 (5 Qs)
                    </button>
                  </Link>
                  
                  {/* RRB Section */}
                  <div className="px-3 py-2 text-sm font-bold text-[#1f2f4a] bg-orange-50 border-l-4 border-orange-600">
                    🚂 RRB
                  </div>
                  <div className="px-6 py-2 text-xs text-gray-400 italic">
                    Coming soon...
                  </div>
                </div>
              )}
            </div>

            <Link to="/instant-help" onClick={() => setMobileMenuOpen(false)}>
              <button className="w-full flex items-center space-x-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                <Sparkles className="w-4 h-4" />
                <span>Instant Help</span>
              </button>
            </Link>

            {/* Language Dropdown Mobile */}
            <div className="w-full">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-[#1f2f4a] text-white rounded-lg hover:bg-[#2a3f5f] transition-colors"
              >
                <Languages className="w-4 h-4" />
                <span className="text-sm font-medium">{getLanguageLabel()}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              
              {langDropdownOpen && (
                <div className="mt-2 bg-white rounded-lg border border-gray-200 overflow-hidden">
                  <button
                    onClick={() => { setDisplayMode('en'); setLangDropdownOpen(false); setMobileMenuOpen(false); }}
                    className="w-full text-center px-4 py-2 hover:bg-gray-100 transition-colors border-b border-gray-200"
                  >
                    English
                  </button>
                  <button
                    onClick={() => { setDisplayMode('mr'); setLangDropdownOpen(false); setMobileMenuOpen(false); }}
                    className="w-full text-center px-4 py-2 hover:bg-gray-100 transition-colors border-b border-gray-200"
                  >
                    मराठी
                  </button>
                  <button
                    onClick={() => { setDisplayMode('both'); setLangDropdownOpen(false); setMobileMenuOpen(false); }}
                    className="w-full text-center px-4 py-2 hover:bg-gray-100 transition-colors"
                  >
                    EN + मराठी
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
