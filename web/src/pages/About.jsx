import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ABOUT, PHOTOS } from '../data/about.js'
import './about.css'

function Cutout({ photo, className, tape = false }) {
  return (
    <figure className={`cutout ${className}`}>
      <img src={photo.src} alt={photo.alt} />
      {tape && <span className="tape" />}
    </figure>
  )
}

export default function About() {
  const navigate = useNavigate()

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') navigate('/')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigate])

  return (
    <div className="about">
      <Link to="/" className="about-back glow-yellow">
        &larr; 2TUFF
      </Link>

      <div className="about-spread">
        <section className="about-page about-left">
          <div className="about-running">
            <span>2TUFF</span>
            <span>INSTRUCTION MANUAL</span>
          </div>
          <div className="about-body">
            <h1 className="about-title">ABOUT</h1>
            <p className="about-desc">{ABOUT.description}</p>
            <p className="about-label">CONTACT</p>
            <ul className="about-contacts">
              {ABOUT.contacts.map(({ label, value, link }) => (
                <li key={label}>
                  <span>{label.toUpperCase()}</span>
                  <i />
                  <span className={value === 'soon' ? 'is-soon' : ''}>
                    {link ? (
                      <a href={link} target={link.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="about-tab">2TUFF</div>
          <p className="about-fine">
            2TUFF is owned by 2TUFF and 2TUFF only. Any attempt to copy, resell, or reproduce 2TUFF products is strictly
            prohibited.
          </p>
          <span className="about-folio">2</span>
        </section>

        <section className="about-page about-right">
          <h2 className="about-story-title">ARCHIVE</h2>
          <Cutout photo={PHOTOS.crewMagazine} className="about-cut-magazine" />
          <Cutout photo={PHOTOS.setup} className="about-cut-setup" />
          <Cutout photo={PHOTOS.nightVision} className="about-cut-night" tape />
          <Cutout photo={PHOTOS.magazineWall} className="about-cut-wall" />
          <div className="about-note">
            <span className="tape" />
            {ABOUT.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <Cutout photo={PHOTOS.crewCards} className="about-cut-cards" />
          <Cutout photo={PHOTOS.sackboy} className="about-cut-sackboy" />
          <span className="about-folio">3</span>
        </section>
      </div>
    </div>
  )
}
