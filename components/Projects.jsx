import styles from './Projects.module.css'

const PROJECTS = [
  {
    id: 'p1',
    emoji: '🤖',
    gradient: 'linear-gradient(135deg, #1a1a2e, #16213e)',
    name: 'AI Personal Assistant',
    type: 'Azure OpenAI · ERP Integration',
    href: 'https://github.com/Junaid-Nazir-828/project_overview/blob/main/AI%20Based%20Personal%20Assistant/README.md',
  },
  {
    id: 'p2',
    emoji: '📄',
    gradient: 'linear-gradient(135deg, #2d1b69, #11998e)',
    name: 'Oposconia',
    type: 'AI Document Analysis Tool',
    href: 'https://oposconia.com',
  },
  {
    id: 'p3',
    emoji: '🌾',
    gradient: 'linear-gradient(135deg, #134e5e, #71b280)',
    name: 'InFarmer',
    type: 'Agri-Tech Platform · WaterSprint',
    href: 'https://infarmer.io/',
  },
  {
    id: 'p4',
    emoji: '💡',
    gradient: 'linear-gradient(135deg, #1f4037, #99f2c8)',
    name: 'IoT Electricity Conservation',
    type: 'Raspberry Pi · Human Detection ML',
    href: 'https://github.com/Junaid-Nazir-828/project_overview/tree/main/public/IoT%20Based%20Electricity%20Conservation%20System',
  },
  {
    id: 'p5',
    emoji: '🔍',
    gradient: 'linear-gradient(135deg, #373b44, #4286f4)',
    name: 'Twitter/Telegram Spam Bot',
    type: 'ML · Twitter API · Telegram API',
    href: 'https://github.com/Junaid-Nazir-828/project_overview/blob/main/Twitter%20Scrapper/README.md',
  },
  {
    id: 'p6',
    emoji: '🎓',
    gradient: 'linear-gradient(135deg, #0f0c29, #302b63)',
    name: 'ScholarMatch',
    type: 'Scholarship Platform · Next.js · Stripe',
    href: 'https://scholar-sepia.vercel.app/',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title reveal">
          <span className="t1">RECENT</span>
          <span className="t2">PROJECTS</span>
        </h2>

        <div className={styles.list}>
          {PROJECTS.map((p, i) => (
            <a
              key={p.id}
              href={p.href}
              target={p.href !== '#' ? '_blank' : undefined}
              rel="noopener noreferrer"
              className={`${styles.item} reveal`}
              style={{ transitionDelay: `${i * 0.07}s` }}
            >
              <div className={styles.thumb} style={{ background: p.gradient }}>
                <span className={styles.thumbEmoji}>{p.emoji}</span>
              </div>
              <div className={styles.info}>
                <h4 className={styles.name}>{p.name}</h4>
                <p className={styles.type}>{p.type}</p>
              </div>
              <span className={styles.arrow}>↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}