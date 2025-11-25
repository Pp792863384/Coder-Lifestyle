import React from 'react'
import styles from './Footer.module.css'

const footerLinks = {
  shop: ['Headphones', 'Earbuds', 'Speakers', 'Smart Watches', 'Accessories'],
  support: ['Track Order', 'Warranty & Support', 'FAQs', 'Service Centers', 'Contact Us'],
  company: ['About boAt', 'Careers', 'Blog', 'Press', 'Investors'],
}

const socialLinks = [
  { name: 'Instagram', url: 'https://instagram.com' },
  { name: 'Twitter', url: 'https://twitter.com' },
  { name: 'YouTube', url: 'https://youtube.com' },
  { name: 'Facebook', url: 'https://facebook.com' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const handleSubscribe = (event) => {
    event.preventDefault()
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.wave}></div>
      <div className={styles.container}>
        <div className={styles.topSection}>
          <div className={styles.brand}>
            <img src="/LogoTitle.jpg" alt="boAt Lifestyle" className={styles.logo} />
            <p>
              Discover premium audio experiences crafted for every moment. Join the tribe and
              elevate your sound, style, and lifestyle with boAt.
            </p>
            <div className={styles.socials}>
              {socialLinks.map((social) => (
                <a key={social.name} href={social.url} aria-label={social.name} target="_blank" rel="noreferrer">
                  <span>{social.name.slice(0, 1)}</span>
                </a>
              ))}
            </div>
          </div>

          <div className={styles.linksSection}>
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4>{title.charAt(0).toUpperCase() + title.slice(1)}</h4>
                <ul>
                  {links.map((link) => (
                    <li key={link}>
                      <a href="/#">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className={styles.newsletter}>
            <h4>Stay in the Loop</h4>
            <p>Get exclusive access to launches, offers, and personalized recommendations.</p>
            <form onSubmit={handleSubscribe}>
              <input type="email" placeholder="Enter your email" aria-label="Email" />
              <button type="submit">Subscribe</button>
            </form>
            <small>By subscribing, you agree to receive marketing emails from boAt.</small>
          </div>
        </div>

        <div className={styles.bottomSection}>
          <p>© {currentYear} Coder Lifestyle. All rights reserved.</p>
          <div className={styles.legalLinks}>
            <a href="/privacy">Privacy Policy</a>
            <span>•</span>
            <a href="/terms">Terms & Conditions</a>
            <span>•</span>
            <a href="/returns">Returns & Warranty</a>
          </div>
        </div>
      </div>
    </footer>
  )
}