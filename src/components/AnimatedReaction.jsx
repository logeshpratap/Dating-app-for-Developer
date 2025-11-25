import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './AnimatedReaction.css'

/**
 * BUN-13: Receive animated reactions below code
 * Terminal-style typing effect for reactions below code snippets
 */
const AnimatedReaction = ({ reaction, delay = 0, onComplete }) => {
  const [displayedText, setDisplayedText] = useState('')
  const [isComplete, setIsComplete] = useState(false)
  const [showCursor, setShowCursor] = useState(true)

  const terminalReactions = {
    '🔥': '$ echo "This code is fire!"',
    '💻': '$ git commit -m "Love this snippet"',
    '🐛': '$ debug("Found a bug in my heart")',
    '✨': '$ npm install --save awesome-code',
    '🚀': '$ deploy --production',
    '💡': '$ sudo make-me-smart',
    '❤️': '$ return true; // <3',
    '👏': '$ clap --times infinity',
  }

  const reactionText = terminalReactions[reaction] || `$ react "${reaction}"`

  useEffect(() => {
    let currentIndex = 0
    const typingSpeed = 50 // milliseconds per character
    let cursorInterval

    // Start typing after delay
    const typingTimeout = setTimeout(() => {
      const typingInterval = setInterval(() => {
        if (currentIndex < reactionText.length) {
          setDisplayedText(reactionText.substring(0, currentIndex + 1))
          currentIndex++
        } else {
          clearInterval(typingInterval)
          setIsComplete(true)
          
          // Blink cursor for a bit, then hide it
          setTimeout(() => {
            setShowCursor(false)
            if (onComplete) {
              setTimeout(onComplete, 500)
            }
          }, 2000)
        }
      }, typingSpeed)

      // Cursor blinking effect
      cursorInterval = setInterval(() => {
        setShowCursor(prev => !prev)
      }, 530)
    }, delay)

    return () => {
      clearTimeout(typingTimeout)
      if (cursorInterval) clearInterval(cursorInterval)
    }
  }, [reactionText, delay, onComplete])

  return (
    <AnimatePresence>
      <motion.div
        className="animated-reaction"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.3 }}
      >
        <div className="terminal-line">
          <span className="terminal-prompt">$</span>
          <span className="terminal-text">
            {displayedText}
            {showCursor && <span className="terminal-cursor">▊</span>}
          </span>
        </div>
        <div className="reaction-emoji">{reaction}</div>
      </motion.div>
    </AnimatePresence>
  )
}

/**
 * Container component for multiple animated reactions
 */
export const AnimatedReactionsContainer = ({ reactions = [], maxReactions = 3 }) => {
  const [displayedReactions, setDisplayedReactions] = useState([])
  const [completedCount, setCompletedCount] = useState(0)

  useEffect(() => {
    if (reactions.length > 0) {
      const newReactions = reactions.slice(0, maxReactions).map((reaction, index) => ({
        id: Date.now() + index,
        reaction,
        delay: index * 800, // Stagger reactions
      }))
      setDisplayedReactions(newReactions)
      setCompletedCount(0)
    }
  }, [reactions, maxReactions])

  const handleReactionComplete = (reactionId) => {
    setCompletedCount(prev => prev + 1)
    // Remove reaction after completion animation
    setTimeout(() => {
      setDisplayedReactions(prev => prev.filter(r => r.id !== reactionId))
    }, 1000)
  }

  if (displayedReactions.length === 0) return null

  return (
    <div className="animated-reactions-container">
      {displayedReactions.map(({ id, reaction, delay }) => (
        <AnimatedReaction
          key={id}
          reaction={reaction}
          delay={delay}
          onComplete={() => handleReactionComplete(id)}
        />
      ))}
    </div>
  )
}

export default AnimatedReaction

