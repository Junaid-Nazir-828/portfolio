import styles from './Hero.module.css'

const STATS = [
  { num: '+3',  label: 'Years of\nExperience' },
  { num: '+50', label: 'Projects\nCompleted' },
  { num: '+30', label: 'Worldwide\nClients' },
]

const SKILL_CARDS = [
  {
    variant: 'orange',
    icon: (
      <svg viewBox="0 0 24 24" fill="white" width={18} height={18}>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
      </svg>
    ),
    title: 'Full Stack Web Dev,\nReact & Next.js',
  },
  {
    variant: 'lime',
    icon: (
      <svg viewBox="0 0 24 24" fill="#111" width={18} height={18}>
        <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
      </svg>
    ),
    title: 'Python, AI/ML,\nFastAPI & Django',
  },
]

const SOCIALS = [
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/junaid-nazir-b91a13226/',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width={14} height={14}>
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    href: 'https://github.com/junaid-nazir-828',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width={14} height={14}>
        <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
      </svg>
    ),
  },
  {
    label: 'Email',
    href: 'mailto:Junaidnazir828@gmail.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width={14} height={14}>
        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
      </svg>
    ),
  },
  {
    label: 'Fiverr',
    href: 'https://fiverr.com/code_of_duty',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width={14} height={14}>
        <path d="M16.25 16.25v-10h-10v3.75h2.5v-1.25h3.75v7.5h-2.5v2.5h8.75v-2.5h-2.5zm-8.75 0h-2.5v2.5h2.5v-2.5z" />
      </svg>
    ),
  },
]

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className="container">
        <div className={styles.inner}>

          {/* ── Profile Card ── */}
          <div className={`${styles.profileCard} fade-up`}>
            <div className={styles.imgWrap}>
              <span className={styles.initials}>JN</span>
            </div>
            <div className={styles.badge}>
              <svg viewBox="0 0 24 24" fill="white" width={10} height={10}>
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
              </svg>
            </div>
            <h3 className={styles.name}>Junaid Nazir</h3>
            <p className={styles.tagline}>
              A Full Stack AI Developer who builds innovative web & AI solutions.
            </p>
            <div className={styles.socials}>
              {SOCIALS.map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                   className={styles.socialBtn} title={s.label}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* ── Right Side ── */}
          <div className={styles.right}>
            <h1 className={`${styles.title} fade-up delay-1`}>
              <span className={styles.titleTop}>FULL STACK</span>
              <span className={styles.titleBot}>AI DEVELOPER</span>
            </h1>

            <p className={`${styles.desc} fade-up delay-2`}>
              Passionate about creating intuitive and engaging user experiences.
              Specialised in transforming ideas into beautifully crafted products —
              from web platforms to AI-powered tools.
            </p>

            <div className={`${styles.statsRow} fade-up delay-3`}>
              {STATS.map(s => (
                <div key={s.label} className={styles.stat}>
                  <span className={styles.statNum}>{s.num}</span>
                  <span className={styles.statLabel}>{s.label}</span>
                </div>
              ))}
            </div>

            <div className={`${styles.skillCards} fade-up delay-4`}>
              {SKILL_CARDS.map(card => (
                <div key={card.variant} className={`${styles.skillCard} ${styles[card.variant]}`}>
                  <div className={styles.cardIcon}>{card.icon}</div>
                  <h4 className={styles.cardTitle}>{card.title}</h4>
                  <div className={styles.cardArrow}>
                    <svg viewBox="0 0 24 24" width={12} height={12} fill="currentColor">
                      <path d="M7 17l9.2-9.2M17 17V7H7" stroke="currentColor" strokeWidth="2"
                            fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className={styles.cardRing} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}