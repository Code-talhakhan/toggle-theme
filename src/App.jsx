import './App.css'
import { useState } from 'react'
import { FaSun, FaMoon } from "react-icons/fa6" 

function App() {
  const [isDark, setIsDark] = useState(false) 
  
  return (
    <div className={`app ${isDark ? "dark" : "light"}`}>
      <main className="card">
        <header className="header">
          <div className="badge">
            <span className="dot"></span>
            <h4>Status: {isDark ? "Dark" : "Light"}</h4>
          </div>
          <div className="icon">
            {isDark ? <FaMoon className="moon" /> : <FaSun className="sun" />}
          </div>
        </header>

        <section className="hero">
          <h1>Minimalist Workspace</h1>
          <p>A beautifully calibrated interface designed for deep focus and seamless transitions between light and dark environments.</p>
          <button className="toggle-btn" onClick={() => setIsDark(!isDark)}>
            Switch to {isDark ? "Light" : "Dark"}
          </button>
        </section>
      </main>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Talha.dev. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App