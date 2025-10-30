import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Suivi from './pages/Suivi'
import Processus from './pages/Processus'
import AIChatbot from './components/aichatbot/AIChatbot'


function App() {

  return (
    <>
      {/* Chatbot affiché sur toutes les pages */}
      <AIChatbot />

      {/* Routes principales */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/suivi" element={<Suivi />} />
        <Route path="/processus" element={<Processus />} />
      </Routes>
    </>
  )
}

export default App
