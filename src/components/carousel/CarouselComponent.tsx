import type { ReactNode } from "react"
import { motion, useAnimation } from "framer-motion"
import { useEffect } from "react"

interface CarouselComponentsProps {
  Titre: string
  Description: string
  Image: string
  Button: ReactNode
  active?: boolean
  ImageAnimation?:string
}

export default function CarouselComponentFormat({
  Titre,
  Description,
  Image,
  Button,
  active,
  ImageAnimation
}: CarouselComponentsProps) {


  const imageControls = useAnimation()
  const textControls = useAnimation()
  const getInitialPosition = (ImageAnimation?: string) => {
    switch (ImageAnimation) {
      case "en bas":
        return { y: 100, x: 0 }
      case "haut":
        return { y: -100, x: 0 }
      case "gauche":
        return { x: -100, y: 0 }
      case "droite":
        return { x: 100, y: 0 }
      default:
        return { y: 100, x: 0 } // par défaut, du bas
    }
  }

  useEffect(() => {
    if (active) {
      // Rejoue les animations à chaque fois que le slide devient actif
      imageControls.start({
        y: 0,
        opacity: 1,
        transition: { duration: 0.8, ease: "easeOut" },
      })
      textControls.start({
        y: 0,
        opacity: 1,
        transition: { duration: 0.7, ease: "easeOut", delay: 0.2 },
      })
    } else {
      // Prépare l'état avant l'entrée du prochain slide
        const startPos = getInitialPosition(ImageAnimation)
        imageControls.set({ ...startPos, opacity: 1 })
         if (ImageAnimation) {
            // seulement si une animation est prévue
            textControls.set({ y: -60, opacity: 0 })
        } else {
            textControls.set({ y: 0, opacity: 1 })
        }
    }
  }, [active])

  return (
    <div className="relative h-[672px] w-full overflow-hidden">
      {/* Image animée depuis le bas */}
      <motion.img
        src={Image}
        alt="support technique entreprise"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay noir */}
      <div className="absolute inset-0 bg-black opacity-60"></div>

      {/* Texte animé depuis le haut */}
      <motion.div
        animate={textControls}
        className="relative z-10 top-[180px] lg:top-[248px]  left-[calc(100%-85%)] grid grid-flow-col grid-rows-3 gap-[25px] justify-items-start text-left text-white lg:w-full max-w-[300px] lg:max-w-[585px] font"
      >
        <h1 className="text-4xl font-bold">{Titre}</h1>
        <div>{Description}</div>
        {Button}
      </motion.div>
    </div>
  )
}
