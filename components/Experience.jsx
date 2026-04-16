import styles from './Experience.module.css'

const JOBS = [
  {
    title: 'Full Stack AI Developer',
    company: 'Aaxon Solutions, Rawalpindi',
    date: 'July 2025 – Present',
    desc: 'Development and deployment of web and AI solutions. Building intelligent systems integrating LLMs, RAG pipelines, and modern web frameworks.',
  },
  {
    title: 'Full Stack Developer',
    company: 'WaterSprint Ltd, Lahore',
    date: 'July 2024 – July 2025',
    desc: 'Worked on InFarmer, an Agri-Tech product. Built responsive features, optimised data pipelines, and integrated third-party agricultural APIs.',
  },
  {
    title: 'Full Stack Intern',
    company: 'Aaxon Solutions, Rawalpindi',
    date: 'July 2023 – Sept 2023',
    desc: 'Developed responsive web solutions and Telegram bots with API integrations including OpenAI, Twitter, and Telegram.',
  },
  {
    title: 'Freelance Developer',
    company: 'Fiverr',
    date: 'July 2022 – July 2025',
    desc: 'Development and deployment of various web, AI and desktop solutions. Built API-based bots integrating OpenAI, Twitter, Telegram, WhatsApp, Twilio, and Outlook.',
  },
]

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title reveal">
          <span className="t1">3 YEARS OF</span>
          <span className="t2">EXPERIENCE</span>
        </h2>

        <div className={styles.list}>
          {JOBS.map((job, i) => (
            <div
              key={i}
              className={`${styles.item} reveal`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className={styles.left}>
                <h4 className={styles.title}>{job.title}</h4>
                <p className={styles.company}>{job.company}</p>
                <p className={styles.desc}>{job.desc}</p>
              </div>
              <div className={styles.right}>
                <span className={styles.date}>{job.date}</span>
                <span className={styles.arrow}>↗</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}