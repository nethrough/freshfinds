import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light'
    setTheme(savedTheme)
    document.documentElement.setAttribute('data-theme', savedTheme)
  }, [])

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('aos-animate')
        }
      })
    }, observerOptions)

    const elementsToAnimate = document.querySelectorAll('[data-aos]')
    elementsToAnimate.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
    localStorage.setItem('theme', newTheme)
  }

  return (
    <div className="App">
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="header-text">
              <h1 className="logo">
                <span className="logo-icon">🌱</span>
                Fresh Finds
              </h1>
              <p className="tagline">A peer-to-peer marketplace for fresh produce.</p>
              <div className="header-stats">
                <div className="stat">
                  <span className="stat-number">10K+</span>
                  <span className="stat-label">Farmers</span>
                </div>
                <div className="stat">
                  <span className="stat-number">50K+</span>
                  <span className="stat-label">Products</span>
                </div>
                <div className="stat">
                  <span className="stat-number">100K+</span>
                  <span className="stat-label">Happy Users</span>
                </div>
              </div>
            </div>
            <div className="header-image">
              <div className="hero-illustration">
                <div className="floating-element fruit-1">🥕</div>
                <div className="floating-element fruit-2">🌽</div>
                <div className="floating-element fruit-3">🥬</div>
                <div className="floating-element fruit-4">🍎</div>
                <div className="central-graphic">
                  <div className="farmer-icon">👨‍🌾</div>
                  <div className="arrow-right">→</div>
                  <div className="consumer-icon">👥</div>
                </div>
              </div>
            </div>
          </div>
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </header>

      <main className="main">
        <section className="about-section">
          <div className="container">
            <div className="about-content">
              <div className="about-text">
                <h2 data-aos="fade-up">About Fresh Finds</h2>
                <p data-aos="fade-up" data-aos-delay="100">
                  Fresh Finds is an innovative platform that connects farmers, resellers, and consumers directly, 
                  creating a seamless marketplace for fresh produce. By eliminating middlemen, we ensure farmers 
                  get fair prices while consumers access the freshest products at competitive rates.
                </p>
                <p data-aos="fade-up" data-aos-delay="200">
                  Built with React (Vite) for a lightning-fast frontend experience, Firebase for reliable backend 
                  services, and Python ML algorithms for intelligent price prediction, Fresh Finds represents the 
                  future of agricultural commerce.
                </p>
                <div className="about-features" data-aos="fade-up" data-aos-delay="300">
                  <div className="about-feature">
                    <span className="check-icon">✓</span>
                    <span>Zero commission fees</span>
                  </div>
                  <div className="about-feature">
                    <span className="check-icon">✓</span>
                    <span>24/7 customer support</span>
                  </div>
                  <div className="about-feature">
                    <span className="check-icon">✓</span>
                    <span>Secure payments</span>
                  </div>
                </div>
              </div>
              <div className="about-image" data-aos="fade-left">
                <div className="market-illustration">
                  <div className="market-stall">🏪</div>
                  <div className="produce-items">
                    <span className="produce-item">🥒</span>
                    <span className="produce-item">🌶️</span>
                    <span className="produce-item">🥕</span>
                    <span className="produce-item">🫐</span>
                  </div>
                  <div className="connection-lines"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="features-section">
          <div className="container">
            <h2 data-aos="fade-up">Key Features</h2>
            <div className="features-grid">
              <div className="feature-card glass-effect" data-aos="fade-up" data-aos-delay="100">
                <div className="feature-icon-wrapper">
                  <div className="feature-icon">🍅</div>
                  <div className="icon-bg"></div>
                </div>
                <h3>Direct Sales</h3>
                <p>Connect farmers directly with consumers, eliminating middlemen and ensuring fair prices for all parties.</p>
                <div className="feature-badge">🚀 Popular</div>
              </div>
              <div className="feature-card glass-effect" data-aos="fade-up" data-aos-delay="200">
                <div className="feature-icon-wrapper">
                  <div className="feature-icon">📈</div>
                  <div className="icon-bg"></div>
                </div>
                <h3>Price Prediction</h3>
                <p>AI-powered machine learning algorithms predict market prices to help farmers and buyers make informed decisions.</p>
                <div className="feature-badge">🤖 AI-Powered</div>
              </div>
              <div className="feature-card glass-effect" data-aos="fade-up" data-aos-delay="300">
                <div className="feature-icon-wrapper">
                  <div className="feature-icon">⚡</div>
                  <div className="icon-bg"></div>
                </div>
                <h3>Real-time Updates</h3>
                <p>Live inventory updates and instant notifications powered by Firebase ensure you never miss an opportunity.</p>
                <div className="feature-badge">⚡ Live</div>
              </div>
            </div>
            <div className="features-showcase" data-aos="fade-up" data-aos-delay="400">
              <div className="showcase-item">
                <div className="showcase-icon">📱</div>
                <span>Mobile First</span>
              </div>
              <div className="showcase-item">
                <div className="showcase-icon">🔒</div>
                <span>Secure</span>
              </div>
              <div className="showcase-item">
                <div className="showcase-icon">🌍</div>
                <span>Global Reach</span>
              </div>
            </div>
          </div>
        </section>

        <section className="tech-stack-section">
          <div className="container">
            <h2 data-aos="fade-up">Technology Stack</h2>
            <div className="tech-stack">
              <div className="tech-category" data-aos="fade-right" data-aos-delay="100">
                <h3>Frontend</h3>
                <div className="tech-items">
                  <div className="tech-item">
                    <div className="tech-icon">⚛️</div>
                    <span className="tech-label">React</span>
                    <span className="tech-desc">UI Library</span>
                  </div>
                  <div className="tech-item">
                    <div className="tech-icon">⚡</div>
                    <span className="tech-label">Vite</span>
                    <span className="tech-desc">Build Tool</span>
                  </div>
                </div>
              </div>
              <div className="tech-category" data-aos="fade-up" data-aos-delay="200">
                <h3>Backend</h3>
                <div className="tech-items">
                  <div className="tech-item">
                    <div className="tech-icon">🔥</div>
                    <span className="tech-label">Firebase</span>
                    <span className="tech-desc">Database & Auth</span>
                  </div>
                  <div className="tech-item">
                    <div className="tech-icon">🐍</div>
                    <span className="tech-label">Python ML</span>
                    <span className="tech-desc">Price Prediction</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="architecture-diagram" data-aos="zoom-in" data-aos-delay="400">
              <div className="arch-node frontend">
                <div className="node-icon">💻</div>
                <span>Frontend</span>
              </div>
              <div className="arch-arrow">→</div>
              <div className="arch-node backend">
                <div className="node-icon">⚙️</div>
                <span>Backend</span>
              </div>
              <div className="arch-arrow">→</div>
              <div className="arch-node ml">
                <div className="node-icon">🧠</div>
                <span>ML Engine</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>Project by N. Wickramasinghe | Portfolio Showcase</p>
        </div>
      </footer>
    </div>
  )
}

export default App