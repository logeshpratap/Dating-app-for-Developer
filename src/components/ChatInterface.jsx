import React, { useState, useRef, useEffect } from 'react'
import LanguageSelector from './LanguageSelector'
import CodeSnippet from './CodeSnippet'
import { AnimatedReactionsContainer } from './AnimatedReaction'
import './ChatInterface.css'

/**
 * Main Chat Interface integrating:
 * - BUN-10: Language selection when pasting code
 * - BUN-13: Animated reactions below code
 */
const ChatInterface = () => {
  const [messages, setMessages] = useState([])
  const [inputText, setInputText] = useState('')
  const [showLanguageSelector, setShowLanguageSelector] = useState(false)
  const [selectedLanguage, setSelectedLanguage] = useState('javascript')
  const [languageSelectorPosition, setLanguageSelectorPosition] = useState({ x: 0, y: 0 })
  const [codeToSend, setCodeToSend] = useState('')
  const [reactions, setReactions] = useState([])
  const textareaRef = useRef(null)
  const inputAreaRef = useRef(null)
  const messagesEndRef = useRef(null)

  // Auto-detect language from code patterns
  const detectLanguage = (code) => {
    const codeLower = code.toLowerCase().trim()
    
    if (codeLower.includes('function') && codeLower.includes('=>')) return 'javascript'
    if (codeLower.includes('def ') || codeLower.includes('import ')) return 'python'
    if (codeLower.includes('public class') || codeLower.includes('System.out')) return 'java'
    if (codeLower.includes('<!doctype') || codeLower.includes('<html')) return 'html'
    if (codeLower.includes('{') && codeLower.includes('color:') || codeLower.includes('background:')) return 'css'
    if (codeLower.includes('interface ') || codeLower.includes('type ')) return 'typescript'
    if (codeLower.includes('SELECT') || codeLower.includes('FROM')) return 'sql'
    if (codeLower.includes('<?php')) return 'php'
    if (codeLower.includes('package ') && codeLower.includes('func ')) return 'go'
    
    return 'javascript' // default
  }

  const handlePaste = (e) => {
    const pastedText = e.clipboardData.getData('text')
    
    // Check if pasted text looks like code (has indentation, brackets, etc.)
    const looksLikeCode = /^\s*[\{\[\(]|^\s*(function|def|class|import|const|let|var|public|private)/m.test(pastedText)
    
    if (looksLikeCode && pastedText.length > 20) {
      e.preventDefault()
      const detected = detectLanguage(pastedText)
      setCodeToSend(pastedText)
      setSelectedLanguage(detected)
      
      // Position language selector near the input
      if (inputAreaRef.current) {
        const rect = inputAreaRef.current.getBoundingClientRect()
        setLanguageSelectorPosition({
          x: rect.left,
          y: rect.top - 60
        })
      }
      
      setShowLanguageSelector(true)
    }
  }

  const handleLanguageSelect = (language) => {
    setSelectedLanguage(language)
    setShowLanguageSelector(false)
    
    // Insert code into input with markdown code block syntax
    const codeBlock = `\`\`\`${language}\n${codeToSend}\n\`\`\``
    setInputText(prev => prev + codeBlock)
    setCodeToSend('')
  }

  const handleSendMessage = () => {
    if (!inputText.trim()) return

    const newMessage = {
      id: Date.now(),
      text: inputText,
      timestamp: new Date(),
      isCode: inputText.includes('```'),
    }

    setMessages(prev => [...prev, newMessage])
    setInputText('')
    setShowLanguageSelector(false)
  }

  const handleReaction = (messageId, emoji) => {
    setReactions(prev => [...prev, emoji])
  }

  const extractCodeFromMessage = (text) => {
    const codeBlockRegex = /```(\w+)?\n([\s\S]*?)```/g
    const matches = []
    let match
    
    while ((match = codeBlockRegex.exec(text)) !== null) {
      matches.push({
        language: match[1] || 'javascript',
        code: match[2].trim()
      })
    }
    
    return matches
  }

  const extractTextParts = (text) => {
    const parts = []
    const codeBlockRegex = /```(\w+)?\n([\s\S]*?)```/g
    let lastIndex = 0
    let match

    while ((match = codeBlockRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push({
          type: 'text',
          content: text.substring(lastIndex, match.index)
        })
      }
      parts.push({
        type: 'code',
        language: match[1] || 'javascript',
        code: match[2].trim()
      })
      lastIndex = match.index + match[0].length
    }

    if (lastIndex < text.length) {
      parts.push({
        type: 'text',
        content: text.substring(lastIndex)
      })
    }

    return parts.length > 0 ? parts : [{ type: 'text', content: text }]
  }

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <div className="chat-interface">
      <div className="chat-header">
        <div className="chat-header-info">
          <div className="avatar">💻</div>
          <div>
            <div className="chat-name">Dev Match</div>
            <div className="chat-status">● Online</div>
          </div>
        </div>
        <button className="back-button">←</button>
      </div>

      <div className="chat-messages">
        {messages.map((message) => {
          const parts = extractTextParts(message.text)
          
          return (
            <div key={message.id} className="message sent">
              <div className="message-content">
                {parts.map((part, index) => {
                  if (part.type === 'code') {
                    return (
                      <div key={index} className="message-code-block">
                        <CodeSnippet
                          code={part.code}
                          language={part.language}
                          onReaction={(emoji) => handleReaction(message.id, emoji)}
                        />
                        <AnimatedReactionsContainer
                          reactions={reactions.filter((_, i) => i < 3)}
                          maxReactions={3}
                        />
                      </div>
                    )
                  }
                  return (
                    <div key={index} className="message-text">
                      {part.content}
                    </div>
                  )
                })}
              </div>
              <div className="message-time">
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          )
        })}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-area" ref={inputAreaRef}>
        {showLanguageSelector && (
          <LanguageSelector
            onLanguageSelect={handleLanguageSelect}
            detectedLanguage={selectedLanguage}
            position={languageSelectorPosition}
          />
        )}
        
        <div className="input-container">
          <textarea
            ref={textareaRef}
            className="chat-input"
            placeholder="Type a message or paste code..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onPaste={handlePaste}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                handleSendMessage()
              }
            }}
            rows={1}
          />
          <button
            className="send-button"
            onClick={handleSendMessage}
            disabled={!inputText.trim()}
            aria-label="Send message"
          >
            ➤
          </button>
        </div>
        
        <div className="input-hint">
          💡 Tip: Paste code to automatically detect language and format
        </div>
      </div>
    </div>
  )
}

export default ChatInterface

