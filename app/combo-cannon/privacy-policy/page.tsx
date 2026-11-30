import type { Metadata } from 'next'
import Link from 'next/link'
import styles from '../cc.module.css'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'What data Combo Cannon collects, why, and the choices you have.',
}

const EMAIL = 'enesakkosedev@gmail.com'

export default function ComboCannonPrivacy() {
  return (
    <main>
      <div className={styles.langs}>
        <a className={styles.pill} href='#en'>English</a>
        <a className={styles.pill} href='#tr'>Türkçe</a>
      </div>

      <div id='en' className={`${styles.ribbon} ${styles.blue}`}>
        <h1>Privacy Policy</h1>
        <p>Effective date: 30 November 2026</p>
      </div>
      <section className={styles.card}>
        <p>
          Combo Cannon (“the game”) is made by Enes Akköse (“we”). This policy explains what data the game collects, why, and the
          choices you have. The game has no accounts: we never ask for your name, email or phone number.
        </p>

        <h3>1. Data the game collects</h3>
        <table>
          <thead>
            <tr><th>What</th><th>Why</th><th>Shared with</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>A random install ID created by the game (not your Apple ID or advertising ID), device model, iOS version, app version, language</td>
              <td>Game analytics: to see crashes, balance difficulty and improve the game</td>
              <td>GameAnalytics</td>
            </tr>
            <tr>
              <td>Gameplay events (e.g. targets reached, shots, helpers used, shop visits) and in-app purchase events (product and price, never payment details)</td>
              <td>Game analytics</td>
              <td>GameAnalytics</td>
            </tr>
            <tr>
              <td>Data used to show ads (see section 3)</td>
              <td>Showing ads, measuring them, preventing fraud</td>
              <td>Google AdMob</td>
            </tr>
          </tbody>
        </table>
        <p>
          This data is not linked to your identity and is not used to track you across other companies’ apps or websites. The game does
          not ask for App Tracking Transparency permission and does not read your advertising identifier (IDFA).
        </p>

        <h3>2. In-app purchases</h3>
        <p>
          Purchases are handled entirely by Apple through the App Store. We never see or store your payment details. Apple tells the game
          which item was bought so it can be delivered.
        </p>

        <h3>3. Advertising (Google AdMob)</h3>
        <p>
          The game shows ads served by Google AdMob. To serve and measure ads, Google may collect information such as your device type,
          operating system, IP address (used to estimate an approximate location), and how you interact with ads. If you are in the
          European Economic Area, the United Kingdom or Switzerland, the game asks for your consent through Google’s consent form before
          personalised ads are shown; you can change your choice at any time in <b>Settings → Privacy options</b>. Buying “Remove Ads”
          turns off ads between games (ads you choose to watch for a reward stay available).
        </p>
        <p>
          Learn more: <a href='https://policies.google.com/technologies/partner-sites'>How Google uses information from sites or apps that use its services</a> and the{' '}
          <a href='https://policies.google.com/privacy'>Google Privacy Policy</a>.
        </p>

        <h3>4. Analytics (GameAnalytics)</h3>
        <p>
          We use GameAnalytics to understand how the game is played. It receives the random install ID and the gameplay data listed above.
          See the <a href='https://gameanalytics.com/privacy'>GameAnalytics privacy policy</a>.
        </p>

        <h3>5. Data stored on your device</h3>
        <p>
          Your progress, coins, purchased items, settings and a local log of game events are saved only on your iPhone. Deleting the game
          deletes them. Items bought with money that are permanent (such as Remove Ads) can be restored with “Restore purchases”.
        </p>

        <h3>6. Children</h3>
        <p>The game is not directed at children under 13 and we do not knowingly collect personal information from them.</p>

        <h3>7. How long data is kept</h3>
        <p>
          Analytics data is kept by GameAnalytics according to their retention rules and only in a form that does not identify you.
          Advertising data is handled by Google under its own policies.
        </p>

        <h3>8. Your choices and rights</h3>
        <ul>
          <li>Change ad consent (EEA/UK/Switzerland): Settings → Privacy options in the game.</li>
          <li>Stop all data collection: delete the game.</li>
          <li>
            Ask a question or request deletion of analytics data: contact us below. Because the data is not linked to you, please include
            the approximate date you played so we can help.
          </li>
        </ul>

        <h3>9. Changes</h3>
        <p>If this policy changes, the new version will be posted on this page with a new effective date.</p>

        <h3>10. Contact</h3>
        <p>
          Enes Akköse – <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <br />
          <Link href='/combo-cannon/support'>Support page</Link>
        </p>
      </section>

      <div id='tr' className={`${styles.ribbon} ${styles.purple}`}>
        <h1>Gizlilik Politikası</h1>
        <p>Yürürlük tarihi: 30 Kasım 2026</p>
      </div>
      <section className={styles.card}>
        <p>
          Combo Cannon (“oyun”) Enes Akköse (“biz”) tarafından geliştirilmiştir. Bu politika, oyunun hangi verileri neden topladığını ve
          hangi seçeneklere sahip olduğunuzu açıklar. Oyunda hesap yoktur: adınızı, e-postanızı ya da telefon numaranızı asla istemeyiz.
        </p>

        <h3>1. Oyunun topladığı veriler</h3>
        <table>
          <thead>
            <tr><th>Ne</th><th>Neden</th><th>Kiminle paylaşılır</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>Oyunun oluşturduğu rastgele bir kurulum kimliği (Apple kimliğiniz ya da reklam kimliğiniz değil), cihaz modeli, iOS sürümü, uygulama sürümü, dil</td>
              <td>Oyun analitiği: hataları görmek, zorluğu dengelemek ve oyunu geliştirmek</td>
              <td>GameAnalytics</td>
            </tr>
            <tr>
              <td>Oyun olayları (ulaşılan hedefler, atışlar, kullanılan yardımcılar, mağaza ziyaretleri gibi) ve uygulama içi satın alma olayları (ürün ve fiyat; ödeme bilgisi asla)</td>
              <td>Oyun analitiği</td>
              <td>GameAnalytics</td>
            </tr>
            <tr>
              <td>Reklam göstermek için kullanılan veriler (bkz. 3. bölüm)</td>
              <td>Reklam göstermek, ölçmek, dolandırıcılığı önlemek</td>
              <td>Google AdMob</td>
            </tr>
          </tbody>
        </table>
        <p>
          Bu veriler kimliğinizle ilişkilendirilmez ve sizi başka şirketlerin uygulama ya da sitelerinde izlemek için kullanılmaz. Oyun
          “Uygulama İzleme Şeffaflığı” izni istemez ve reklam kimliğinizi (IDFA) okumaz.
        </p>

        <h3>2. Uygulama içi satın almalar</h3>
        <p>
          Satın almalar tamamen Apple tarafından App Store üzerinden yapılır. Ödeme bilgilerinizi hiçbir zaman görmez ve saklamayız. Apple,
          ürünün teslim edilebilmesi için oyuna hangi ürünün alındığını bildirir.
        </p>

        <h3>3. Reklamlar (Google AdMob)</h3>
        <p>
          Oyunda Google AdMob reklamları gösterilir. Google, reklamları sunmak ve ölçmek için cihaz türü, işletim sistemi, IP adresi
          (yaklaşık konum tahmini için) ve reklamlarla etkileşiminiz gibi bilgileri toplayabilir. Avrupa Ekonomik Alanı, Birleşik Krallık ya
          da İsviçre’deyseniz oyun, kişiselleştirilmiş reklam göstermeden önce Google’ın izin formuyla onayınızı ister; tercihinizi
          istediğiniz zaman oyunda <b>Ayarlar → Gizlilik seçenekleri</b> bölümünden değiştirebilirsiniz. “Reklamları Kaldır” satın
          alındığında oyunlar arasındaki reklamlar kapanır (ödül için kendi isteğinizle izlediğiniz reklamlar kullanılabilir kalır).
        </p>
        <p>
          Daha fazla bilgi: <a href='https://policies.google.com/technologies/partner-sites?hl=tr'>Google’ın, hizmetlerini kullanan site ve uygulamalardan gelen bilgileri nasıl kullandığı</a> ve{' '}
          <a href='https://policies.google.com/privacy?hl=tr'>Google Gizlilik Politikası</a>.
        </p>

        <h3>4. Analitik (GameAnalytics)</h3>
        <p>
          Oyunun nasıl oynandığını anlamak için GameAnalytics kullanırız. GameAnalytics, rastgele kurulum kimliğini ve yukarıdaki oyun
          verilerini alır. Bkz. <a href='https://gameanalytics.com/privacy'>GameAnalytics gizlilik politikası</a>.
        </p>

        <h3>5. Cihazınızda saklanan veriler</h3>
        <p>
          İlerlemeniz, jetonlarınız, satın aldığınız öğeler, ayarlarınız ve oyun olaylarının yerel kaydı yalnızca iPhone’unuzda saklanır.
          Oyunu silmek bunları da siler. Parayla alınan kalıcı ürünler (Reklamları Kaldır gibi) “Satın alımları geri yükle” ile geri
          alınabilir.
        </p>

        <h3>6. Çocuklar</h3>
        <p>Oyun 13 yaşın altındaki çocuklara yönelik değildir ve onlardan bilerek kişisel bilgi toplamayız.</p>

        <h3>7. Verilerin saklanma süresi</h3>
        <p>
          Analitik veriler GameAnalytics tarafından kendi saklama kurallarına göre ve sizi tanımlamayan biçimde tutulur. Reklam verileri
          Google tarafından kendi politikalarına göre işlenir.
        </p>

        <h3>8. Seçenekleriniz ve haklarınız</h3>
        <ul>
          <li>Reklam iznini değiştirmek (AEA/BK/İsviçre): oyunda Ayarlar → Gizlilik seçenekleri.</li>
          <li>Tüm veri toplamayı durdurmak: oyunu silin.</li>
          <li>
            Soru sormak ya da analitik verilerin silinmesini istemek: aşağıdaki adresten bize yazın. Veriler sizinle ilişkilendirilmediği
            için yardımcı olabilmemiz adına yaklaşık oynadığınız tarihi belirtin.
          </li>
        </ul>
        <p>6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamındaki taleplerinizi de aynı adrese iletebilirsiniz.</p>

        <h3>9. Değişiklikler</h3>
        <p>Bu politika değişirse yeni sürüm bu sayfada yeni yürürlük tarihiyle yayımlanır.</p>

        <h3>10. İletişim</h3>
        <p>
          Enes Akköse – <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <br />
          <Link href='/combo-cannon/support#tr'>Destek sayfası</Link>
        </p>
      </section>
    </main>
  )
}
