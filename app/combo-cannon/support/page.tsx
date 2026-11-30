import type { Metadata } from 'next'
import Link from 'next/link'
import styles from '../cc.module.css'

export const metadata: Metadata = {
  title: 'Support',
  description: 'Help with Combo Cannon: purchases, refunds, progress and ads.',
}

const EMAIL = 'enesakkosedev@gmail.com'
const MAILTO = `mailto:${EMAIL}?subject=Combo%20Cannon`

export default function ComboCannonSupport() {
  return (
    <main>
      <div className={styles.langs}>
        <a className={styles.pill} href='#en'>English</a>
        <a className={styles.pill} href='#tr'>Türkçe</a>
      </div>

      <div id='en' className={`${styles.ribbon} ${styles.green}`}>
        <h1>Support</h1>
        <p>We usually answer within two working days</p>
      </div>
      <section className={styles.card}>
        <p style={{ textAlign: 'center' }}>
          <a className={`${styles.button} ${styles.buttonYellow}`} href={MAILTO}>
            Email us
          </a>
        </p>
        <p className={styles.muted} style={{ textAlign: 'center' }}>
          {EMAIL} · Please include your iPhone model, iOS version and, for purchases, the date of the purchase.
        </p>

        <h3>I bought something but did not receive it</h3>
        <p>
          Open the game again with an internet connection; pending purchases are delivered automatically. For “Remove Ads” and the Starter
          Pack, go to Settings or the Shop’s Coins tab and tap <b>Restore purchases</b>.
        </p>
        <h3>How do I get a refund?</h3>
        <p>
          Refunds are handled by Apple: <a href='https://reportaproblem.apple.com'>reportaproblem.apple.com</a>.
        </p>
        <h3>I lost my progress</h3>
        <p>
          Progress is saved on your iPhone only. Deleting the game deletes it. Permanent purchases can be restored; coins, balls and helpers
          that were used up cannot.
        </p>
        <h3>Ads</h3>
        <p>
          “Remove Ads” removes the ads shown between games. Ads you choose to watch for a reward stay available. In the EEA, UK and
          Switzerland you can change ad consent in Settings → Privacy options.
        </p>
        <h3>Privacy</h3>
        <p>
          See our <Link href='/combo-cannon/privacy-policy'>privacy policy</Link>.
        </p>
      </section>

      <div id='tr' className={`${styles.ribbon} ${styles.red}`}>
        <h1>Destek</h1>
        <p>Genellikle iki iş günü içinde cevap veriyoruz</p>
      </div>
      <section className={styles.card}>
        <p style={{ textAlign: 'center' }}>
          <a className={`${styles.button} ${styles.buttonYellow}`} href={MAILTO}>
            Bize yaz
          </a>
        </p>
        <p className={styles.muted} style={{ textAlign: 'center' }}>
          {EMAIL} · Lütfen iPhone modelini, iOS sürümünü ve satın alma sorunlarında satın alma tarihini yaz.
        </p>

        <h3>Satın aldım ama ürün gelmedi</h3>
        <p>
          Oyunu internete bağlıyken yeniden aç; bekleyen satın almalar otomatik teslim edilir. “Reklamları Kaldır” ve Başlangıç Paketi için
          Ayarlar’da ya da Mağaza’nın Jeton sekmesinde <b>Satın alımları geri yükle</b>’ye dokun.
        </p>
        <h3>İadeyi nasıl alırım?</h3>
        <p>
          İadeleri Apple yapar: <a href='https://reportaproblem.apple.com'>reportaproblem.apple.com</a>.
        </p>
        <h3>İlerlemem kayboldu</h3>
        <p>
          İlerleme yalnızca iPhone’unda saklanır; oyunu silmek onu da siler. Kalıcı satın almalar geri yüklenebilir; harcanmış jeton, can
          topu ve yardımcılar geri yüklenemez.
        </p>
        <h3>Reklamlar</h3>
        <p>
          “Reklamları Kaldır” oyunlar arasındaki reklamları kaldırır. Ödül için kendi isteğinle izlediğin reklamlar kullanılabilir kalır.
          AEA, Birleşik Krallık ve İsviçre’de reklam iznini Ayarlar → Gizlilik seçenekleri’nden değiştirebilirsin.
        </p>
        <h3>Gizlilik</h3>
        <p>
          <Link href='/combo-cannon/privacy-policy#tr'>Gizlilik politikamıza</Link> bakabilirsin.
        </p>
      </section>
    </main>
  )
}
