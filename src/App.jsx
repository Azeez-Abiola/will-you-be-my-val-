import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Heart, Sparkles, Music, Star } from 'lucide-react'
import './App.css'

function App() {
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 })
  const [accepted, setAccepted] = useState(false)
  const [yesButtonSize, setYesButtonSize] = useState(1)
  const [noClickCount, setNoClickCount] = useState(0)

  const messages = [
    "No? Are you sure? 🥺",
    "Think again... please? ❤️",
    "Don't do this to me! 😭",
    "I'll give you chocolate! 🍫",
    "Is that your final answer? 😰",
    "I'm going to cry... 💔"
  ]

  const handleNoClick = () => {
    setNoClickCount(prev => prev + 1)
    setYesButtonSize(prev => prev + 0.3)

    // Move "No" button to a random position
    const newX = Math.random() * 200 - 100
    const newY = Math.random() * 200 - 100
    setNoButtonPosition({ x: newX, y: newY })
  }

  const handleYesClick = () => {
    setAccepted(true)
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff4d6d', '#ff8fa3', '#ffccd5', '#ffffff']
    })
  }

  // Floating hearts background
  const hearts = Array.from({ length: 20 })

  return (
    <div className="container">
      {/* Animated Background Hearts */}
      <div className="heart-background">
        {hearts.map((_, i) => (
          <motion.div
            key={i}
            className="floating-heart"
            initial={{
              top: '110%',
              left: `${Math.random() * 100}%`,
              scale: Math.random() * 0.5 + 0.5,
              opacity: 0.2
            }}
            animate={{
              top: '-10%',
              rotate: 360,
              left: `${(Math.random() * 20 - 10) + (i * 5)}%`,
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 20
            }}
          >
            <Heart fill="currentColor" size={24 + Math.random() * 20} />
          </motion.div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {!accepted ? (
          <motion.div
            key="question"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="glass-card"
          >
            <motion.div
              animate={{
                scale: [1, 1.05, 1],
                rotate: [0, 2, -2, 0]
              }}
              transition={{ duration: 3, repeat: Infinity }}
              style={{ fontSize: '80px', marginBottom: '20px' }}
            >
              🧸
            </motion.div>

            <h1 className="question">Will you be my Valentine?</h1>

            <div className="btn-group">
              <motion.button
                className="btn-yes"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                style={{ scale: yesButtonSize }}
                onClick={handleYesClick}
              >
                Yes! 💖
              </motion.button>

              <motion.button
                className="btn-no"
                animate={{ x: noButtonPosition.x, y: noButtonPosition.y }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                onMouseEnter={handleNoClick}
                onClick={handleNoClick}
              >
                {noClickCount === 0 ? "No" : messages[Math.min(noClickCount - 1, messages.length - 1)]}
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card"
          >
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{ duration: 1, repeat: Infinity }}
              style={{ fontSize: '80px', marginBottom: '10px' }}
            >
              🥰
            </motion.div>

            <h1 className="success-message">YAYYY! I Knew It! 💖</h1>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              style={{
                display: 'inline-block',
                background: 'linear-gradient(45deg, #ff4d6d, #ff8fa3)',
                color: 'white',
                padding: '5px 15px',
                borderRadius: '50px',
                fontSize: '0.9rem',
                fontWeight: '600',
                marginBottom: '10px',
                boxShadow: '0 4px 10px rgba(255, 77, 109, 0.3)'
              }}
            >
              Our 4th Valentine Together 🏆
            </motion.div>

            <p className="sub-message">I'm the luckiest person in the world! ✨</p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              style={{
                marginTop: '30px',
                padding: '25px',
                background: 'rgba(255, 255, 255, 0.9)',
                borderRadius: '20px',
                borderLeft: '6px solid #ff4d6d',
                boxShadow: '0 10px 25px rgba(255, 77, 109, 0.1)',
                textAlign: 'left',
                color: '#590d22',
                fontSize: '1.05rem',
                lineHeight: '1.6',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div style={{ position: 'absolute', top: '-10px', right: '-10px', opacity: 0.1 }}>
                <Heart size={80} fill="#ff4d6d" />
              </div>

              <p style={{ fontWeight: '700', fontSize: '1.2rem', marginBottom: '15px', fontFamily: "'Playfair Display', serif" }}>
                To my beautiful Tomisin, or like I call her, iyawomi ❤️💍✨
              </p>

              <p style={{ marginBottom: '15px', fontStyle: 'italic' }}>
                Every moment spent with you for these past 3+ years always felt like a new day, a new beginning.
                You mean the whole world to me and I could never imagine my life without you.
              </p>

              <p style={{ fontStyle: 'italic' }}>
                You're bold, beautiful, smart, an amazing listener, sexy, gorgeous and above all loving.
                I bless the day I met you ifemi and I'm glad for the 4th time in a row you, my love, are my valentine 💖✨🌹
              </p>
            </motion.div>

            <motion.div
              style={{ marginTop: '20px', display: 'flex', gap: '10px', justifyContent: 'center' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <Sparkles className="text-primary" />
              <Star className="text-secondary" />
              <Heart className="text-primary" fill="#ff4d6d" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
