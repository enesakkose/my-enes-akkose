import Image from 'next/image'
import styles from './cc.module.css'

const APP_STORE_URL = 'https://apps.apple.com/app/id6839741351'

const FEATURES = [
  { img: '/combo-cannon/ball-lava.png', title: 'Fiery combos', text: 'Chain passes for multipliers, fever mode and double passes.' },
  { img: '/combo-cannon/ball-night.png', title: '30+ worlds', text: 'Carnival, candy land, snowy peaks, neon night, lava island…' },
  { img: '/combo-cannon/ball-rainbow.png', title: 'Crazy balls', text: 'Unlock animated lava, galaxy, neon, gold and rainbow balls.' },
]

function AppleLogo() {
  return (
    <svg width='26' height='26' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
      <path d='M16.37 12.6c-.02-2.24 1.83-3.32 1.91-3.37-1.04-1.52-2.66-1.73-3.24-1.75-1.38-.14-2.69.81-3.39.81-.7 0-1.78-.79-2.92-.77-1.5.02-2.89.87-3.66 2.21-1.56 2.71-.4 6.72 1.12 8.92.74 1.08 1.63 2.29 2.79 2.24 1.12-.04 1.54-.72 2.89-.72 1.35 0 1.73.72 2.91.7 1.2-.02 1.96-1.09 2.7-2.17.85-1.25 1.2-2.46 1.22-2.52-.03-.01-2.33-.9-2.35-3.56zM14.15 6.02c.62-.75 1.03-1.78.92-2.82-.89.04-1.96.59-2.6 1.34-.57.66-1.07 1.71-.93 2.73.99.08 2-.5 2.61-1.25z' />
    </svg>
  )
}

export default function ComboCannonHome() {
  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <Image className={styles.logo} src='/combo-cannon/logo.png' alt='Combo Cannon' width={1100} height={560} priority />
          <p className={styles.tagline}>Pull back, aim and fire your cannon through the moving targets of a colourful carnival!</p>
          <a className={`${styles.button} ${styles.buttonGreen}`} href={APP_STORE_URL}>
            <AppleLogo /> Download on the App Store
          </a>
        </div>
        <div className={styles.heroShot}>
          <Image src='/combo-cannon/shot-1.jpg' alt='Shoot through the hole' width={645} height={1398} priority />
        </div>
      </section>

      <div className={`${styles.ribbon} ${styles.blue}`}>
        <h2>Why you&apos;ll love it</h2>
      </div>
      <section className={styles.card}>
        <div className={styles.features}>
          {FEATURES.map((f) => (
            <div key={f.title} className={styles.feature}>
              <Image src={f.img} alt='' width={96} height={96} />
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
        <div className={styles.gallery}>
          {[1, 2, 3, 4, 5].map((i) => (
            <Image key={i} src={`/combo-cannon/shot-${i}.jpg`} alt='' width={645} height={1398} />
          ))}
        </div>
        <p className={styles.muted}>Free to play. Contains ads and optional in-app purchases. Plays offline.</p>
      </section>
    </main>
  )
}
