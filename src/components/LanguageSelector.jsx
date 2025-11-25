import React, { useState, useEffect, useRef } from 'react'
import './LanguageSelector.css'

/**
 * BUN-10: Choose a language when pasting code
 * Allows users to select programming language for proper syntax highlighting
 */
const LanguageSelector = ({ onLanguageSelect, detectedLanguage = null, position = { x: 0, y: 0 } }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedLanguage, setSelectedLanguage] = useState(detectedLanguage || 'javascript')
  const dropdownRef = useRef(null)

  const languages = [
    { value: 'javascript', label: 'JavaScript', icon: '📜' },
    { value: 'typescript', label: 'TypeScript', icon: '📘' },
    { value: 'python', label: 'Python', icon: '🐍' },
    { value: 'java', label: 'Java', icon: '☕' },
    { value: 'cpp', label: 'C++', icon: '⚙️' },
    { value: 'csharp', label: 'C#', icon: '🔷' },
    { value: 'html', label: 'HTML', icon: '🌐' },
    { value: 'css', label: 'CSS', icon: '🎨' },
    { value: 'json', label: 'JSON', icon: '📋' },
    { value: 'sql', label: 'SQL', icon: '🗄️' },
    { value: 'go', label: 'Go', icon: '🐹' },
    { value: 'rust', label: 'Rust', icon: '🦀' },
    { value: 'php', label: 'PHP', icon: '🐘' },
    { value: 'ruby', label: 'Ruby', icon: '💎' },
    { value: 'swift', label: 'Swift', icon: '🐦' },
    { value: 'kotlin', label: 'Kotlin', icon: '🟣' },
  ]

  useEffect(() => {
    if (detectedLanguage) {
      setSelectedLanguage(detectedLanguage)
    }
  }, [detectedLanguage])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  const handleLanguageChange = (lang) => {
    setSelectedLanguage(lang)
    setIsOpen(false)
    onLanguageSelect(lang)
  }

  const selectedLang = languages.find(l => l.value === selectedLanguage) || languages[0]

  return (
    <div 
      className="language-selector" 
      ref={dropdownRef}
      style={{ 
        position: 'absolute',
        left: `${position.x}px`,
        top: `${position.y}px`,
        zIndex: 1000
      }}
    >
      <button
        className="language-selector-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Select programming language"
      >
        <span className="language-icon">{selectedLang.icon}</span>
        <span className="language-name">{selectedLang.label}</span>
        <span className="language-arrow">{isOpen ? '▲' : '▼'}</span>
      </button>

      {isOpen && (
        <div className="language-dropdown">
          {languages.map((lang) => (
            <button
              key={lang.value}
              className={`language-option ${selectedLanguage === lang.value ? 'selected' : ''}`}
              onClick={() => handleLanguageChange(lang.value)}
            >
              <span className="language-icon">{lang.icon}</span>
              <span className="language-name">{lang.label}</span>
              {selectedLanguage === lang.value && (
                <span className="checkmark">✓</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default LanguageSelector

