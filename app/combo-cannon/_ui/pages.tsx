import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import styles from '../cc.module.css'
import { APP_STORE_URL, COPY, PLAY_URL, EMAIL, LANGS, href, type Lang, type PageKey } from './content'

const BALLS = ['/combo-cannon/ball-lava.png', '/combo-cannon/ball-night.png', '/combo-cannon/ball-rainbow.png']

export function meta(lang: Lang, page: PageKey): Metadata {
  const c = COPY[lang]
  const m = page === 'privacy-policy' ? c.privacy : page === 'support' ? c.support : c.home
  const languages = Object.fromEntries(LANGS.map((l) => [l, href(l, page)]))
  return {
    title: page ? m.title : { absolute: 'Combo Cannon' },
    description: m.description,
    alternates: { canonical: href(lang, page), languages: { ...languages, 'x-default': href('en', page) } },
  }
}

function Shell({ lang, page, children }: { lang: Lang; page: PageKey; children: React.ReactNode }) {
  const c = COPY[lang]
  return (
    <div lang={lang}>
      <nav className={styles.nav}>
        <Link href={href(lang)} className={styles.brand}>
          <Image src='/combo-cannon/icon.png' alt='' width={48} height={48} />
          <span>Combo Cannon</span>
        </Link>
        <div className={styles.navLinks}>
          <Link className={styles.pill} href={href(lang, 'support')}>
            {c.nav.support}
          </Link>
          <Link className={styles.pill} href={href(lang, 'privacy-policy')}>
            {c.nav.privacy}
          </Link>
        </div>
      </nav>
      <div className={styles.langs}>
        {LANGS.map((l) => (
          <Link key={l} href={href(l, page)} className={`${styles.langPill} ${l === lang ? styles.langActive : ''}`} hrefLang={l}>
            {COPY[l].langName}
          </Link>
        ))}
      </div>
      {children}
      <footer className={styles.footer}>
        © 2026 Enes Akköse
        <Link href={href(lang)}>{c.nav.home}</Link>
        <Link href={href(lang, 'privacy-policy')}>{c.nav.privacy}</Link>
        <Link href={href(lang, 'support')}>{c.nav.support}</Link>
        <Link href='/'>enesakkose.com</Link>
      </footer>
    </div>
  )
}

function AppleLogo() {
  return (
    <svg width='26' height='26' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
      <path d='M16.37 12.6c-.02-2.24 1.83-3.32 1.91-3.37-1.04-1.52-2.66-1.73-3.24-1.75-1.38-.14-2.69.81-3.39.81-.7 0-1.78-.79-2.92-.77-1.5.02-2.89.87-3.66 2.21-1.56 2.71-.4 6.72 1.12 8.92.74 1.08 1.63 2.29 2.79 2.24 1.12-.04 1.54-.72 2.89-.72 1.35 0 1.73.72 2.91.7 1.2-.02 1.96-1.09 2.7-2.17.85-1.25 1.2-2.46 1.22-2.52-.03-.01-2.33-.9-2.35-3.56zM14.15 6.02c.62-.75 1.03-1.78.92-2.82-.89.04-1.96.59-2.6 1.34-.57.66-1.07 1.71-.93 2.73.99.08 2-.5 2.61-1.25z' />
    </svg>
  )
}

function PlayLogo() {
  return (
    <svg width='24' height='24' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
      <path d='M4.6 2.3c-.3.3-.5.8-.5 1.4v16.6c0 .6.2 1.1.5 1.4l9.3-9.7-9.3-9.7zm10.6 8.4 2.6-2.7-10.9-6.3c-.5-.3-1-.3-1.3-.1l9.6 9.1zm0 2.6-9.6 9.1c.3.2.8.2 1.3-.1l10.9-6.3-2.6-2.7zm5.9-2.3-2.4-1.4-2.8 2.4 2.8 2.4 2.4-1.4c.8-.5.8-1.5 0-2z' />
    </svg>
  )
}

// iPhone 16 Pro style frame drawn in CSS around a clean in-game render.
function Phone() {
  return (
    <div className={styles.phoneWrap}>
      <Image className={styles.floatBall} src='/combo-cannon/ball-lava.png' alt='' width={180} height={180} />
      <Image className={`${styles.floatBall} ${styles.floatBall2}`} src='/combo-cannon/ball-rainbow.png' alt='' width={180} height={180} />
      <div className={styles.phone}>
        <span className={`${styles.sideBtn} ${styles.btnAction}`} />
        <span className={`${styles.sideBtn} ${styles.btnVolUp}`} />
        <span className={`${styles.sideBtn} ${styles.btnVolDown}`} />
        <span className={`${styles.sideBtn} ${styles.btnPower}`} />
        <div className={styles.screen}>
          <Image src='/combo-cannon/screen.jpg' alt='Combo Cannon gameplay' fill sizes='340px' priority />
          <div className={styles.statusBar}>
            <span>9:41</span>
            <span className={styles.statusIcons}>
              <svg width='18' height='12' viewBox='0 0 18 12' fill='currentColor' aria-hidden='true'>
                <rect x='0' y='8' width='3' height='4' rx='1' />
                <rect x='5' y='5.5' width='3' height='6.5' rx='1' />
                <rect x='10' y='3' width='3' height='9' rx='1' />
                <rect x='15' y='0' width='3' height='12' rx='1' />
              </svg>
              <svg width='26' height='12' viewBox='0 0 26 12' fill='none' aria-hidden='true'>
                <rect x='0.5' y='0.5' width='22' height='11' rx='3.5' stroke='currentColor' opacity='0.5' />
                <rect x='2' y='2' width='19' height='8' rx='2' fill='currentColor' />
                <rect x='24' y='4' width='1.5' height='4' rx='0.75' fill='currentColor' opacity='0.5' />
              </svg>
            </span>
          </div>
          <div className={styles.island} />
          <div className={styles.glare} />
        </div>
      </div>
    </div>
  )
}

export function HomePage({ lang }: { lang: Lang }) {
  const c = COPY[lang].home
  return (
    <Shell lang={lang} page=''>
      <main>
        <section className={styles.hero}>
          <div className={styles.heroText}>
            <Image className={styles.logo} src='/combo-cannon/logo.png' alt='Combo Cannon' width={1100} height={560} priority />
            <p className={styles.tagline}>{c.tagline}</p>
            <div className={styles.stores}>
              <a className={`${styles.button} ${styles.buttonGreen}`} href={APP_STORE_URL}>
                <AppleLogo /> {c.download}
              </a>
              <a className={`${styles.button} ${styles.buttonGreen}`} href={PLAY_URL}>
                <PlayLogo /> {c.downloadPlay}
              </a>
            </div>
          </div>
          <Phone />
        </section>

        <div className={`${styles.ribbon} ${styles.blue}`}>
          <h2>{c.why}</h2>
        </div>
        <section className={styles.card}>
          <div className={styles.features}>
            {c.features.map((f, i) => (
              <div key={f.title} className={styles.feature}>
                <Image src={BALLS[i]} alt='' width={120} height={120} />
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
          <div className={styles.gallery}>
            {[1, 2, 3, 4, 5].map((i) => (
              <Image key={i} src={`/combo-cannon/${lang}/shot-${i}.jpg`} alt='' width={645} height={1398} sizes='(max-width: 760px) 60vw, 190px' />
            ))}
          </div>
          <p className={`${styles.muted} ${styles.center}`}>{c.note}</p>
        </section>
      </main>
    </Shell>
  )
}

export function PrivacyPage({ lang }: { lang: Lang }) {
  const c = COPY[lang].privacy
  return (
    <Shell lang={lang} page='privacy-policy'>
      <main>
        <div className={`${styles.ribbon} ${styles.blue}`}>
          <h1>{c.title}</h1>
          <p>{c.effective}</p>
        </div>
        <section className={styles.card}>
          <p>{c.intro}</p>
          <h3>{c.collectedH}</h3>
          <div className={styles.tableWrap}>
            <table>
              <thead>
                <tr>
                  {c.th.map((t) => (
                    <th key={t}>{t}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.rows.map((r) => (
                  <tr key={r[0]}>
                    {r.map((cell, i) => (
                      <td key={i}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {c.sections.map((s, i) => (
            <div key={i}>
              {s.h && <h3>{s.h}</h3>}
              <div className={styles.body}>{s.body}</div>
            </div>
          ))}
        </section>
      </main>
    </Shell>
  )
}

export function SupportPage({ lang }: { lang: Lang }) {
  const c = COPY[lang].support
  return (
    <Shell lang={lang} page='support'>
      <main>
        <div className={`${styles.ribbon} ${styles.green}`}>
          <h1>{c.title}</h1>
          <p>{c.sub}</p>
        </div>
        <section className={styles.card}>
          <p className={styles.center}>
            <a className={`${styles.button} ${styles.buttonYellow}`} href={`mailto:${EMAIL}?subject=Combo%20Cannon`}>
              {c.cta}
            </a>
          </p>
          <p className={`${styles.muted} ${styles.center}`}>
            {EMAIL} · {c.hint}
          </p>
          {c.faqs.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <div className={styles.body}>{f.a}</div>
            </div>
          ))}
          <h3>{COPY[lang].nav.privacy}</h3>
          <p>
            <Link href={href(lang, 'privacy-policy')}>{COPY[lang].privacy.title}</Link>
          </p>
        </section>
      </main>
    </Shell>
  )
}
