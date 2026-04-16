import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        Built by{' '}
        <a href="mailto:Junaidnazir828@gmail.com" className={styles.link}>
          Muhammad Junaid Nazir
        </a>{' '}
        · All rights reserved © {new Date().getFullYear()}
      </p>
    </footer>
  )
}