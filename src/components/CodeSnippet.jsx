import React from 'react'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'
import { vs } from 'react-syntax-highlighter/dist/esm/styles/prism'
import './CodeSnippet.css'

const CodeSnippet = ({ code, language = 'javascript', theme = 'dark', onReaction }) => {
  const style = theme === 'dark' ? vscDarkPlus : vs

  return (
    <div className={`code-snippet ${theme}-theme`}>
      <div className="code-snippet-header">
        <span className="code-language">{language}</span>
        <button 
          className="code-copy-button"
          onClick={() => {
            navigator.clipboard.writeText(code)
            // Could add a toast notification here
          }}
          aria-label="Copy code"
        >
          📋 Copy
        </button>
      </div>
      <div className="code-snippet-content">
        <SyntaxHighlighter
          language={language}
          style={style}
          customStyle={{
            margin: 0,
            padding: '16px',
            borderRadius: '0 0 8px 8px',
            fontSize: '14px',
            lineHeight: '1.5',
          }}
          showLineNumbers={code.split('\n').length > 3}
        >
          {code}
        </SyntaxHighlighter>
      </div>
      {onReaction && (
        <div className="code-reaction-buttons">
          {['🔥', '💻', '🐛', '✨', '🚀', '💡', '❤️', '👏'].map((emoji) => (
            <button
              key={emoji}
              className="reaction-button"
              onClick={() => onReaction(emoji)}
              aria-label={`React with ${emoji}`}
            >
              {emoji}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default CodeSnippet

