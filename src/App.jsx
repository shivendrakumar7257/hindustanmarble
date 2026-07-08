import { useState, useEffect } from 'react'
import { 
  Globe, 
  Store, 
  Star, 
  MapPin, 
  MessageCircle, 
  Share2, 
  Copy, 
  Check, 
  X,
  Sparkles,
  Award,
  ShieldCheck
} from 'lucide-react'
import './App.css' // Keep default import, will be empty

// Category images removed


function App() {
  const [activeTheme, setActiveTheme] = useState('terracotta')
  const [themeMenuOpen, setThemeMenuOpen] = useState(false)
  const [shareModalOpen, setShareModalOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  // Sync theme with body class
  useEffect(() => {
    const body = document.body
    body.className = '' // Clear existing
    body.classList.add(`theme-${activeTheme}`)
  }, [activeTheme])

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Helper variables

  // Share methods
  const shareOnWhatsApp = () => {
    window.open(`https://api.whatsapp.com/send?text=Check out Hindustan Marble House! ${encodeURIComponent(window.location.href)}`, '_blank')
  }
  const shareOnFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank')
  }
  const shareOnTwitter = () => {
    window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=Explore Hindustan Marble House - Premium Stone and Tiles showroom`, '_blank')
  }

  return (
    <>
      {/* Dynamic Background veins */}
      <div className="background-grid">
        <div className="background-veins"></div>
      </div>

      {/* Floating Controls */}
      <div className="floating-controls">
        {/* Theme Picker */}
        <div style={{ position: 'relative' }}>
          <button 
            className="control-btn" 
            onClick={() => setThemeMenuOpen(!themeMenuOpen)}
            title="Change Theme"
            aria-label="Change Theme"
          >
            <Sparkles size={20} />
          </button>
          
          {themeMenuOpen && (
            <div className="themes-tooltip">
              <button 
                className={`theme-opt-btn ${activeTheme === 'terracotta' ? 'active' : ''}`}
                onClick={() => { setActiveTheme('terracotta'); setThemeMenuOpen(false); }}
              >
                <span style={{ display: 'inline-block', width: 12, height: 12, borderRadius: '50%', background: '#E28C74' }}></span>
                Terracotta Warmth
              </button>
              <button 
                className={`theme-opt-btn ${activeTheme === 'carrara' ? 'active' : ''}`}
                onClick={() => { setActiveTheme('carrara'); setThemeMenuOpen(false); }}
              >
                <span style={{ display: 'inline-block', width: 12, height: 12, borderRadius: '50%', background: '#E5E7EB', border: '1px solid #D4AF37' }}></span>
                Carrara &amp; Gold
              </button>
              <button 
                className={`theme-opt-btn ${activeTheme === 'onyx' ? 'active' : ''}`}
                onClick={() => { setActiveTheme('onyx'); setThemeMenuOpen(false); }}
              >
                <span style={{ display: 'inline-block', width: 12, height: 12, borderRadius: '50%', background: '#12131C', border: '1px solid #F3C63F' }}></span>
                Dark Onyx
              </button>
            </div>
          )}
        </div>

        {/* Share Button */}
        <button 
          className="control-btn" 
          onClick={() => setShareModalOpen(true)}
          title="Share Page"
          aria-label="Share Page"
        >
          <Share2 size={18} />
        </button>
      </div>

      {/* Main Content Wrapper */}
      <div className="app-container">
        
        {/* Profile Header */}
        <header className="profile-header fade-in-up">
          <div className="logo-wrapper">
            <div className="logo-inner">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
                <circle cx="200" cy="200" r="190" fill="#FFFFFF" />
                <g transform="translate(0, -10)">
                  <path d="M 200 85 L 290 145 L 275 145 L 200 95 L 125 145 L 110 145 Z" fill="#0A7A42" />
                  <rect x="260" y="100" width="15" height="30" fill="#0A7A42" />
                  
                  {/* Slabs */}
                  <path d="M 145 195 L 165 150 L 180 150 L 160 195 Z" fill="#D32F2F" />
                  <path d="M 170 195 L 190 150 L 205 150 L 185 195 Z" fill="#EF6C00" />
                  <path d="M 195 195 L 215 150 L 230 150 L 210 195 Z" fill="#2E7D32" />
                  
                  {/* Blue swoop */}
                  <path d="M 120 205 Q 200 220 280 205 C 290 200 295 195 285 200 Q 200 215 115 200 C 105 195 110 200 120 205 Z" fill="#0D47A1" />
                </g>
                <text x="200" y="265" fontFamily="'Playfair Display', serif" fontWeight="900" fontSize="44" fill="#D35400" textAnchor="middle" letterSpacing="1">Hindustan</text>
                <text x="200" y="300" fontFamily="'Montserrat', sans-serif" fontWeight="800" fontSize="19" fill="#1C2833" textAnchor="middle" letterSpacing="3.5">MARBLE HOUSE &amp; TILE</text>
                <text x="200" y="330" fontFamily="'Montserrat', sans-serif" fontWeight="700" fontSize="14" fill="#E67E22" textAnchor="middle" letterSpacing="5">SINCE 2005</text>
              </svg>
            </div>
          </div>

          <div className="profile-title-container">
            <h1 className="profile-title">Hindustan Marble House</h1>
            <div className="profile-subtitle">
              <span>Marble &amp; Tile Showroom</span>
              <span className="since-badge">Since 2005</span>
            </div>
          </div>
          <p className="profile-bio">
            Discover Ghaziabad's premier destination for luxury imported marbles, designer tiles, high-grade granites, and premium sanitary ware.
          </p>
        </header>

        {/* Quick actions removed */}

        {/* Main Links Section */}
        <main className="links-section fade-in-up delay-2">
          
          <a 
            href="https://www.hindustanmarbletiles.com/" 
            className="link-card" 
            target="_blank" 
            rel="noopener noreferrer"
            id="link-website"
          >
            <div className="link-card-content">
              <div className="link-card-icon-container">
                <Globe size={20} />
              </div>
              <div className="link-card-text">
                <span className="link-card-title">Official Website</span>
                <span className="link-card-desc">Explore our full product catalog online</span>
              </div>
            </div>
            <span className="link-card-arrow">➔</span>
          </a>

          <a 
            href="https://www.google.com/search?sca_esv=057afc76dc1a4219&rlz=1C1CHBF_enIN1133IN1133&cs=0&output=search&kgmid=/g/11g9g1y8x9&q=Hindustan+Marble+House&shndl=30&source=sh/x/loc/uni/m1/1&kgs=d5ddbed7ea990e65&utm_source=sh/x/loc/uni/m1/1" 
            className="link-card" 
            target="_blank" 
            rel="noopener noreferrer"
            id="link-gmb"
          >
            <div className="link-card-content">
              <div className="link-card-icon-container">
                <Store size={20} />
              </div>
              <div className="link-card-text">
                <span className="link-card-title">Google My Business</span>
                <span className="link-card-desc">View business profile, photos, and updates</span>
              </div>
            </div>
            <span className="link-card-arrow">➔</span>
          </a>

          <a 
            href="https://google.com/maps/place//data=!4m3!3m2!1s0x390cfaa1d04477c1:0xe920c3946b1c4ef4!12e1?source=g.page.m._&laa=merchant-review-solicitation" 
            className="link-card" 
            target="_blank" 
            rel="noopener noreferrer"
            id="link-reviews"
          >
            <div className="link-card-content">
              <div className="link-card-icon-container">
                <Star size={20} />
              </div>
              <div className="link-card-text">
                <span className="link-card-title">Google Review</span>
                <span className="link-card-desc">Share your experience with our showroom</span>
              </div>
            </div>
            <span className="link-card-arrow">➔</span>
          </a>

          <a 
            href="https://www.google.com/maps/place/Hindustan+Marble+House/@28.662328,77.3410882,14z/data=!4m6!3m5!1s0x390cfaa1d04477c1:0xe920c3946b1c4ef4!8m2!3d28.6607464!4d77.3747338!16s%2Fg%2F11g9g1y8x9?entry=ttu&g_ep=EgoyMDI2MDcwNi4wIKXMDSoASAFQAw%3D%3D" 
            className="link-card" 
            target="_blank" 
            rel="noopener noreferrer"
            id="link-location"
          >
            <div className="link-card-content">
              <div className="link-card-icon-container">
                <MapPin size={20} />
              </div>
              <div className="link-card-text">
                <span className="link-card-title">Shop Location</span>
                <span className="link-card-desc">Get driving directions via Google Maps</span>
              </div>
            </div>
            <span className="link-card-arrow">➔</span>
          </a>

        </main>

        {/* Interactive Google Review Badge */}
        <section className="reviews-widget glass-card fade-in-up delay-3">
          <div className="reviews-info">
            <div className="reviews-stars">
              <Star size={16} fill="#FFC107" />
              <Star size={16} fill="#FFC107" />
              <Star size={16} fill="#FFC107" />
              <Star size={16} fill="#FFC107" />
              <Star size={16} fill="#FFC107" />
              <span className="reviews-score" style={{ marginLeft: 6 }}>4.8</span>
            </div>
            <span className="reviews-count">Based on 500+ Google Reviews</span>
          </div>
          <a 
            href="https://google.com/maps/place//data=!4m3!3m2!1s0x390cfaa1d04477c1:0xe920c3946b1c4ef4!12e1?source=g.page.m._&laa=merchant-review-solicitation" 
            className="reviews-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            Rate Us
          </a>
        </section>

        {/* Product collections and showroom opening hours accordion removed */}

        {/* Trust Badges */}
        <div className="fade-in-up delay-6" style={{ display: 'flex', justifyContent: 'center', gap: 20, opacity: 0.8, fontSize: 12, fontWeight: 600 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-secondary)' }}>
            <ShieldCheck size={16} style={{ color: 'var(--accent-color)' }} />
            <span>100% Quality Assured</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-secondary)' }}>
            <Award size={16} style={{ color: 'var(--accent-color)' }} />
            <span>Trusted Since 2005</span>
          </div>
        </div>

        {/* Footer */}
        <footer className="footer fade-in-up delay-6">
          <p>© {new Date().getFullYear()} Hindustan Marble House. All Rights Reserved.</p>
          <p style={{ marginTop: 4, opacity: 0.7 }}>Crafted for Luxury &amp; Elegance</p>
        </footer>

      </div>

      {/* Share Modal Dialog */}
      {shareModalOpen && (
        <div className="modal-overlay" onClick={() => setShareModalOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShareModalOpen(false)}>
              <X size={20} />
            </button>
            <h3 className="modal-title">Share Showroom Page</h3>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Send this business links page to your friends or family</p>
            
            <div className="share-links-grid">
              <button className="share-opt" onClick={shareOnWhatsApp}>
                <div className="share-icon-circle">
                  <MessageCircle size={20} />
                </div>
                WhatsApp
              </button>
              
              <button className="share-opt" onClick={shareOnFacebook}>
                <div className="share-icon-circle">
                  <span style={{ fontSize: 22, fontWeight: 'bold', fontFamily: 'sans-serif' }}>f</span>
                </div>
                Facebook
              </button>
              
              <button className="share-opt" onClick={shareOnTwitter}>
                <div className="share-icon-circle">
                  <span style={{ fontSize: 18, fontWeight: 'bold' }}>𝕏</span>
                </div>
                Twitter
              </button>

              <button className="share-opt" onClick={copyToClipboard}>
                <div className="share-icon-circle">
                  {copied ? <Check size={18} style={{ color: 'var(--accent-color)' }} /> : <Copy size={18} />}
                </div>
                {copied ? 'Copied' : 'Copy Link'}
              </button>
            </div>

            <div className="copy-input-container">
              <input 
                type="text" 
                readOnly 
                value={window.location.href} 
                className="copy-input"
                onClick={(e) => e.target.select()}
              />
              <button className="copy-btn" onClick={copyToClipboard}>
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default App

