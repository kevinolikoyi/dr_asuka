import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import  { ArrowRight, Check } from "lucide-react"

export default function ButtonEnvoyez() {
  const [sent, setSent] = useState(false)

  const handleClick = () => {
    setSent(true)
    setTimeout(() => setSent(false), 2000) // retour après 2 secondes
  }

  return (
    <motion.button
      onClick={handleClick}
      className={`relative w-[144px] h-[52px] rounded-[140px] flex items-center justify-center font-semibold text-white overflow-hidden `}
      animate={{
        backgroundColor: sent ? "#E70000" : "#000000", // rouge ou noir
        scale: sent ? 1.05 : 1,
      }}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 15,
      }}
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={sent ? "sent" : "send"}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className={`${sent?"me-15 ":"ms-11"}`}
        >
          {sent ? "Envoyé" : "Envoyez"}
        </motion.span>
      </AnimatePresence>

      {/* Petit rond qui se déplace */}
     <motion.div
        className="absolute w-[46px] h-[46px] bg-white rounded-full flex items-center justify-center"
        animate={{
          x: sent ? 45 : -45, // déplacement du rond
        }}
        transition={{
          type: "spring",
          stiffness: 100,
          damping: 15,
        }}
      >
         {sent ? <Check className="text-[var(--as-primary)]"/>  : <ArrowRight className="text-[var(--as-black)] "/>}
      </motion.div>
    </motion.button>
  )
}
