import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLenis } from './hooks/useLenis'
import { wa } from './data/content'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Statement from './components/Statement'
import ComoFunciona from './components/ComoFunciona'
import Atendimentos from './components/Atendimentos'
import Sobre from './components/Sobre'
import Reconhecimentos from './components/Reconhecimentos'
import Faq from './components/Faq'
import Contato from './components/Contato'

function FloatingWhats() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => {
      const nearEnd = window.innerHeight + window.scrollY > document.body.scrollHeight - 900
      setShow(window.scrollY > 700 && !nearEnd)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <AnimatePresence>
      {show && (
        <motion.a
          className="float-wa"
          href={wa()}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.35 }}
        >
          Agendar pelo WhatsApp
        </motion.a>
      )}
    </AnimatePresence>
  )
}

export default function App() {
  useLenis()
  return (
    <>
      <a className="skip" href="#atendimentos">
        Pular para o conteúdo
      </a>
      <Nav />
      <main>
        <Hero />
        <Statement />
        <ComoFunciona />
        <Atendimentos />
        <Sobre />
        <Reconhecimentos />
        <Faq />
      </main>
      <Contato />
      <FloatingWhats />
    </>
  )
}
