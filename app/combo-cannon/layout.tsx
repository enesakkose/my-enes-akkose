import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Baloo_2 } from 'next/font/google'
import styles from './cc.module.css'

// The game's own typeface, so these pages look like Combo Cannon's screens.
const baloo = Baloo_2({
  variable: '--font-baloo',
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '700', '800'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: { default: 'Combo Cannon', template: '%s | Combo Cannon' },
  description: 'Aim, fire and send the ball through the hole of moving carnival targets. A quick one-finger arcade game for iPhone.',
  icons: { icon: '/combo-cannon/icon.png', apple: '/combo-cannon/icon.png' },
}

export default function ComboCannonLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className={`${styles.page} ${baloo.variable}`}>
      <div className={styles.shell}>
        <nav className={styles.nav}>
          <Link href='/combo-cannon' className={styles.brand}>
            <Image src='/combo-cannon/icon.png' alt='' width={48} height={48} />
            <span>Combo Cannon</span>
          </Link>
          <div className={styles.navLinks}>
            <Link className={styles.pill} href='/combo-cannon/support'>
              Support
            </Link>
            <Link className={styles.pill} href='/combo-cannon/privacy-policy'>
              Privacy
            </Link>
          </div>
        </nav>
        {children}
        <footer className={styles.footer}>
          © 2026 Enes Akköse
          <Link href='/combo-cannon/privacy-policy'>Privacy</Link>
          <Link href='/combo-cannon/support'>Support</Link>
          <Link href='/'>enesakkose.com</Link>
        </footer>
      </div>
    </div>
  )
}
