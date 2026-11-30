import type { Metadata } from 'next'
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
  icons: { icon: '/combo-cannon/icon.png', apple: '/combo-cannon/icon.png' },
}

export default function ComboCannonLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className={`${styles.page} ${baloo.variable}`}>
      <div className={styles.shell}>{children}</div>
    </div>
  )
}
