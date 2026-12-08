import { useState, useEffect } from 'react'

export default function TypewriterText({ 
  words = ['Raval Aakash', 'Web Developer', 'MERN Stack Developer'], 
  typingSpeed = 120, 
  deletingSpeed = 60, 
  pauseDuration = 2200 
}) {
  const [wordIndex, setWordIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const targetWord = words[wordIndex]

    let timer

    if (!isDeleting && currentText.length < targetWord.length) {
      // Typing forward
      timer = setTimeout(() => {
        setCurrentText(targetWord.slice(0, currentText.length + 1))
      }, typingSpeed)
    } else if (!isDeleting && currentText.length === targetWord.length) {
      // Completed typing, pause before deleting
      timer = setTimeout(() => {
        setIsDeleting(true)
      }, pauseDuration)
    } else if (isDeleting && currentText.length > 0) {
      // Deleting character by character
      timer = setTimeout(() => {
        setCurrentText(targetWord.slice(0, currentText.length - 1))
      }, deletingSpeed)
    } else if (isDeleting && currentText.length === 0) {
      // Finished deleting, move to next word
      setIsDeleting(false)
      setWordIndex((prev) => (prev + 1) % words.length)
    }

    return () => clearTimeout(timer)
  }, [currentText, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseDuration])

  return (
    <span className="inline">
      <span className="whitespace-pre-wrap">{currentText}</span>
      <span className="typewriter-caret" aria-hidden="true">|</span>
    </span>
  )
}
