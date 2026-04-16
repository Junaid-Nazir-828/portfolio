import styles from './Tools.module.css'

const TOOLS = [
  { emoji: '⚡', bg: '#1a1a2e', name: 'Next.js',    label: 'React Framework' },
  { emoji: '🐍', bg: '#1e3a1e', name: 'Python',     label: 'Backend & AI/ML' },
  { emoji: '🐳', bg: '#0d2137', name: 'Docker',     label: 'Containerisation' },
  { emoji: '🍃', bg: '#1a2e1a', name: 'MongoDB',    label: 'NoSQL Database' },
  { emoji: '🐘', bg: '#1a1e2e', name: 'PostgreSQL', label: 'SQL Database' },
  { emoji: '☁️',  bg: '#2e1e0d', name: 'AWS',        label: 'Cloud Platform' },
  { emoji: '🤖', bg: '#1e1a2e', name: 'OpenAI',     label: 'AI Integration' },
  { emoji: '🚀', bg: '#2e1a1a', name: 'FastAPI',    label: 'Python API' },
  { emoji: '⚛️',  bg: '#0d1e2e', name: 'React',      label: 'UI Library' },
  { emoji: '🎨', bg: '#1e2e1a', name: 'Tailwind',   label: 'CSS Framework' },
  { emoji: '🐙', bg: '#1a1a1a', name: 'GitHub',     label: 'Version Control' },
  { emoji: '🦅', bg: '#2e1a0d', name: 'Django',     label: 'Python Framework' },
]

export default function Tools() {
  return (
    <section id="tools" className="section">
      <div className="container">
        <h2 className="section-title reveal">
          <span className="t1">PREMIUM</span>
          <span className="t2">TOOLS</span>
        </h2>

        <div className={styles.grid}>
          {TOOLS.map((tool, i) => (
            <div
              key={tool.name}
              className={`${styles.item} reveal`}
              style={{ transitionDelay: `${i * 0.05}s` }}
            >
              <div className={styles.icon} style={{ background: tool.bg }}>
                <span className={styles.emoji}>{tool.emoji}</span>
              </div>
              <div className={styles.info}>
                <h5 className={styles.name}>{tool.name}</h5>
                <span className={styles.label}>{tool.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}