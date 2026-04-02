import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ProjectDetail from './pages/ProjectDetail'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import CustomCursor from './components/CustomCursor'

function App() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  return (
    <BrowserRouter>
      <div className="relative min-h-screen">
        {!isMobile && <CustomCursor />}
        <Navbar />
        <Routes>
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route
            path="/"
            element={
              <main>
                <Hero />
                <About />
                <Skills />
                <Projects />
                <Experience />
                <Contact />
              </main>
            }
          />
        </Routes>

        <footer className="py-8 text-sm">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-gray-400">
            <p>© {new Date().getFullYear()} Sahil Vijay Singh — Built with React & Tailwind</p>
            <div className="flex items-center gap-3">
              <a href="https://github.com/SahilVijaySingh28" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors" aria-label="GitHub">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.73.5.75 5.48.75 11.78c0 4.9 3.17 9.06 7.57 10.53.55.1.75-.24.75-.53 0-.26-.01-1.12-.02-2.03-3.08.67-3.73-1.48-3.73-1.48-.5-1.28-1.22-1.62-1.22-1.62-.99-.68.07-.67.07-.67 1.1.08 1.68 1.13 1.68 1.13.97 1.66 2.54 1.18 3.16.9.1-.7.38-1.18.69-1.45-2.46-.28-5.05-1.23-5.05-5.48 0-1.21.43-2.2 1.13-2.98-.12-.28-.5-1.4.11-2.92 0 0 .92-.29 3.02 1.13a10.4 10.4 0 012.75-.37c.93.01 1.87.13 2.75.37 2.1-1.42 3.02-1.13 3.02-1.13.61 1.52.23 2.64.11 2.92.7.78 1.13 1.77 1.13 2.98 0 4.26-2.6 5.19-5.08 5.47.39.34.74 1.01.74 2.04 0 1.48-.01 2.67-.01 3.03 0 .29.2.64.76.53C19.08 20.84 22.25 16.68 22.25 11.78 22.25 5.48 17.27.5 12 .5z"/></svg>
              </a>
              <a href="mailto:sahilvijaysingh28@gmail.com" className="hover:text-white transition-colors">sahilvijaysingh28@gmail.com</a>
              <a href="https://www.linkedin.com/in/sahil-vijay-singh-897242285/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
              <a href="https://www.instagram.com/btwitxsahil/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
            </div>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App

