import type { ReactNode } from 'react'

// The game's languages (i18n.gd). English lives at /combo-cannon, the others at /combo-cannon/<lang>.
export const LANGS = ['en', 'tr', 'es', 'pt', 'de'] as const
export type Lang = (typeof LANGS)[number]
export type PageKey = '' | 'privacy-policy' | 'support'

export const EMAIL = 'enesakkosedev@gmail.com'
export const APP_STORE_URL = 'https://apps.apple.com/app/id6839741351'
export const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.enesakkose.combocannon'

export const href = (lang: Lang, page: PageKey = '') =>
  '/combo-cannon' + (lang === 'en' ? '' : `/${lang}`) + (page ? `/${page}` : '')

export const isLang = (v: string): v is Lang => (LANGS as readonly string[]).includes(v)

const mail = <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
const apple = <a href='https://reportaproblem.apple.com'>reportaproblem.apple.com</a>
const gplay = <a href='https://support.google.com/googleplay/answer/2479637'>support.google.com/googleplay</a>
const ga = (text: string) => <a href='https://gameanalytics.com/privacy'>{text}</a>
const gPartner = (lang: string, text: string) => (
  <a href={`https://policies.google.com/technologies/partner-sites?hl=${lang}`}>{text}</a>
)
const gPrivacy = (lang: string, text: string) => <a href={`https://policies.google.com/privacy?hl=${lang}`}>{text}</a>

type Section = { h: string; body: ReactNode }
type Faq = { q: string; a: ReactNode }

export type Copy = {
  langName: string
  nav: { support: string; privacy: string; home: string }
  home: {
    title: string
    description: string
    tagline: string
    download: string
    downloadPlay: string
    why: string
    features: { title: string; text: string }[]
    note: string
  }
  privacy: {
    title: string
    description: string
    effective: string
    intro: string
    collectedH: string
    th: [string, string, string]
    rows: [string, string, string][]
    sections: Section[]
  }
  support: {
    title: string
    description: string
    sub: string
    cta: string
    hint: string
    faqs: Faq[]
  }
}

export const COPY: Record<Lang, Copy> = {
  en: {
    langName: 'English',
    nav: { support: 'Support', privacy: 'Privacy', home: 'Home' },
    home: {
      title: 'Combo Cannon',
      description: 'Aim, fire and send the ball through the hole of moving carnival targets. A quick one-finger arcade game for iPhone.',
      tagline: 'Pull back, aim and fire your cannon through the moving targets of a colourful carnival!',
      download: 'Download on the App Store',
      downloadPlay: 'Get it on Google Play',
      why: 'Why you’ll love it',
      features: [
        { title: 'Fiery combos', text: 'Chain perfect shots for multipliers, fever mode and double passes.' },
        { title: '30+ worlds', text: 'Carnival, candy land, snowy peaks, neon night, lava island and more.' },
        { title: 'Crazy balls', text: 'Unlock animated lava, galaxy, neon, gold and rainbow balls.' },
      ],
      note: 'Free to play. Contains ads and optional in-app purchases. Plays offline.',
    },
    privacy: {
      title: 'Privacy Policy',
      description: 'What data Combo Cannon collects, why, and the choices you have.',
      effective: 'Effective date: 2 December 2026',
      intro:
        'Combo Cannon (“the game”) is made by Enes Akköse (“we”). This policy explains what data the game collects, why, and the choices you have. The game has no accounts: we never ask for your name, email or phone number.',
      collectedH: '1. Data the game collects',
      th: ['What', 'Why', 'Shared with'],
      rows: [
        [
          'A random install ID created by the game (not your Apple ID, Google account or advertising ID), device model, iOS or Android version, app version, language',
          'Game analytics: to see crashes, balance difficulty and improve the game',
          'GameAnalytics',
        ],
        [
          'Gameplay events (e.g. targets reached, shots, helpers used, shop visits) and in-app purchase events (product and price, never payment details)',
          'Game analytics',
          'GameAnalytics',
        ],
        ['Data used to show ads (see section 3)', 'Showing ads, measuring them, preventing fraud', 'Google AdMob'],
      ],
      sections: [
        {
          h: '',
          body: 'This data is not linked to your identity and is not used to track you across other companies’ apps or websites. The game does not ask for App Tracking Transparency permission and does not read your advertising identifier (IDFA). On Android, Google AdMob may use your device’s advertising ID; you can reset or delete it in your phone’s settings.',
        },
        {
          h: '2. In-app purchases',
          body: 'Purchases are handled entirely by the store you downloaded the game from: Apple (App Store) or Google (Google Play). We never see or store your payment details. The store tells the game which item was bought so it can be delivered.',
        },
        {
          h: '3. Advertising (Google AdMob)',
          body: (
            <>
              The game shows ads served by Google AdMob. To serve and measure ads, Google may collect information such as your device type,
              operating system, IP address (used to estimate an approximate location), and how you interact with ads. If you are in the
              European Economic Area, the United Kingdom or Switzerland, the game asks for your consent through Google’s consent form before
              personalised ads are shown; you can change your choice at any time in <b>Settings → Privacy options</b>. Buying “Remove Ads”
              turns off ads between games (ads you choose to watch for a reward stay available). Learn more:{' '}
              {gPartner('en', 'how Google uses information from sites or apps that use its services')} and the{' '}
              {gPrivacy('en', 'Google Privacy Policy')}.
            </>
          ),
        },
        {
          h: '4. Analytics (GameAnalytics)',
          body: (
            <>
              We use GameAnalytics to understand how the game is played. It receives the random install ID and the gameplay data listed above.
              See the {ga('GameAnalytics privacy policy')}.
            </>
          ),
        },
        {
          h: '5. Data stored on your device',
          body: 'Your progress, coins, purchased items, settings and a local log of game events are saved only on your device. Deleting the game deletes them. Items bought with money that are permanent (such as Remove Ads) can be restored with “Restore purchases”.',
        },
        { h: '6. Children', body: 'The game is not directed at children under 13 and we do not knowingly collect personal information from them.' },
        {
          h: '7. How long data is kept',
          body: 'Analytics data is kept by GameAnalytics according to their retention rules and only in a form that does not identify you. Advertising data is handled by Google under its own policies. We do not keep any data ourselves; if you ask us to delete analytics data, we do it within 30 days.',
        },
        {
          h: '8. Your choices and rights',
          body: (
            <ul>
              <li>Change ad consent (EEA/UK/Switzerland): Settings → Privacy options in the game.</li>
              <li>Stop all data collection: delete the game.</li>
              <li>
                Ask a question or request deletion of analytics data: contact us below. Because the data is not linked to you, please include
                the approximate date you played so we can help.
              </li>
            </ul>
          ),
        },
        { h: '9. Changes', body: 'If this policy changes, the new version will be posted on this page with a new effective date.' },
        { h: '10. Contact', body: <>Enes Akköse – {mail}</> },
      ],
    },
    support: {
      title: 'Support',
      description: 'Help with Combo Cannon: purchases, refunds, progress and ads.',
      sub: 'We usually answer within two working days',
      cta: 'Email us',
      hint: 'Please include your phone model, iOS or Android version and, for purchases, the date of the purchase.',
      faqs: [
        {
          q: 'I bought something but did not receive it',
          a: (
            <>
              Open the game again with an internet connection; pending purchases are delivered automatically. For “Remove Ads” and the
              Starter Pack, go to Settings or the Shop’s Coins tab and tap <b>Restore purchases</b>.
            </>
          ),
        },
        { q: 'How do I get a refund?', a: <>Refunds are handled by the store you bought from: Apple ({apple}) or Google Play ({gplay}).</> },
        {
          q: 'I lost my progress',
          a: 'Progress is saved on your device only. Deleting the game deletes it. Permanent purchases can be restored; coins, balls and helpers that were used up cannot.',
        },
        {
          q: 'Ads',
          a: '“Remove Ads” removes the ads shown between games. Ads you choose to watch for a reward stay available. In the EEA, UK and Switzerland you can change ad consent in Settings → Privacy options.',
        },
      ],
    },
  },

  tr: {
    langName: 'Türkçe',
    nav: { support: 'Destek', privacy: 'Gizlilik', home: 'Ana sayfa' },
    home: {
      title: 'Combo Cannon',
      description: 'Nişan al, ateşle ve topu hareketli lunapark hedeflerinin deliğinden geçir. iPhone için tek parmakla oynanan hızlı bir arcade oyunu.',
      tagline: 'Çek, nişan al ve topunu renkli lunaparkın hareketli hedeflerinden geçir!',
      download: 'App Store’dan İndir',
      downloadPlay: 'Google Play’den İndir',
      why: 'Neden seveceksin?',
      features: [
        { title: 'Ateşli kombolar', text: 'Mükemmel atışları zincirle; çarpanlar, ateş modu ve çift geçişler kazan.' },
        { title: '30+ dünya', text: 'Lunapark, şeker diyarı, karlı tepeler, neon gece, lav adası ve dahası.' },
        { title: 'Çılgın toplar', text: 'Animasyonlu lav, galaksi, neon, altın ve gökkuşağı topların kilidini aç.' },
      ],
      note: 'Ücretsiz oyna. Reklam ve isteğe bağlı uygulama içi satın alma içerir. İnternetsiz oynanır.',
    },
    privacy: {
      title: 'Gizlilik Politikası',
      description: 'Combo Cannon’ın hangi verileri neden topladığı ve seçeneklerin.',
      effective: 'Yürürlük tarihi: 2 Aralık 2026',
      intro:
        'Combo Cannon (“oyun”) Enes Akköse (“biz”) tarafından geliştirilmiştir. Bu politika, oyunun hangi verileri neden topladığını ve hangi seçeneklere sahip olduğunuzu açıklar. Oyunda hesap yoktur: adınızı, e-postanızı ya da telefon numaranızı asla istemeyiz.',
      collectedH: '1. Oyunun topladığı veriler',
      th: ['Ne', 'Neden', 'Kiminle paylaşılır'],
      rows: [
        [
          'Oyunun oluşturduğu rastgele bir kurulum kimliği (Apple kimliğiniz, Google hesabınız ya da reklam kimliğiniz değil), cihaz modeli, iOS veya Android sürümü, uygulama sürümü, dil',
          'Oyun analitiği: hataları görmek, zorluğu dengelemek ve oyunu geliştirmek',
          'GameAnalytics',
        ],
        [
          'Oyun olayları (ulaşılan hedefler, atışlar, kullanılan yardımcılar, mağaza ziyaretleri gibi) ve uygulama içi satın alma olayları (ürün ve fiyat; ödeme bilgisi asla)',
          'Oyun analitiği',
          'GameAnalytics',
        ],
        ['Reklam göstermek için kullanılan veriler (bkz. 3. bölüm)', 'Reklam göstermek, ölçmek, dolandırıcılığı önlemek', 'Google AdMob'],
      ],
      sections: [
        {
          h: '',
          body: 'Bu veriler kimliğinizle ilişkilendirilmez ve sizi başka şirketlerin uygulama ya da sitelerinde izlemek için kullanılmaz. Oyun “Uygulama İzleme Şeffaflığı” izni istemez ve reklam kimliğinizi (IDFA) okumaz. Android’de Google AdMob cihazın reklam kimliğini kullanabilir; bu kimliği telefonunuzun ayarlarından sıfırlayabilir veya silebilirsiniz.',
        },
        {
          h: '2. Uygulama içi satın almalar',
          body: 'Satın almalar tamamen oyunu indirdiğiniz mağaza tarafından yapılır: Apple (App Store) ya da Google (Google Play). Ödeme bilgilerinizi hiçbir zaman görmez ve saklamayız. Mağaza, ürünün teslim edilebilmesi için oyuna hangi ürünün alındığını bildirir.',
        },
        {
          h: '3. Reklamlar (Google AdMob)',
          body: (
            <>
              Oyunda Google AdMob reklamları gösterilir. Google, reklamları sunmak ve ölçmek için cihaz türü, işletim sistemi, IP adresi
              (yaklaşık konum tahmini için) ve reklamlarla etkileşiminiz gibi bilgileri toplayabilir. Avrupa Ekonomik Alanı, Birleşik Krallık ya
              da İsviçre’deyseniz oyun, kişiselleştirilmiş reklam göstermeden önce Google’ın izin formuyla onayınızı ister; tercihinizi
              istediğiniz zaman oyunda <b>Ayarlar → Gizlilik seçenekleri</b> bölümünden değiştirebilirsiniz. “Reklamları Kaldır” satın
              alındığında oyunlar arasındaki reklamlar kapanır (ödül için kendi isteğinizle izlediğiniz reklamlar kullanılabilir kalır). Daha
              fazla bilgi: {gPartner('tr', 'Google’ın, hizmetlerini kullanan site ve uygulamalardan gelen bilgileri nasıl kullandığı')} ve{' '}
              {gPrivacy('tr', 'Google Gizlilik Politikası')}.
            </>
          ),
        },
        {
          h: '4. Analitik (GameAnalytics)',
          body: (
            <>
              Oyunun nasıl oynandığını anlamak için GameAnalytics kullanırız. GameAnalytics, rastgele kurulum kimliğini ve yukarıdaki oyun
              verilerini alır. Bkz. {ga('GameAnalytics gizlilik politikası')}.
            </>
          ),
        },
        {
          h: '5. Cihazınızda saklanan veriler',
          body: 'İlerlemeniz, jetonlarınız, satın aldığınız öğeler, ayarlarınız ve oyun olaylarının yerel kaydı yalnızca cihazınızda saklanır. Oyunu silmek bunları da siler. Parayla alınan kalıcı ürünler (Reklamları Kaldır gibi) “Satın alımları geri yükle” ile geri alınabilir.',
        },
        { h: '6. Çocuklar', body: 'Oyun 13 yaşın altındaki çocuklara yönelik değildir ve onlardan bilerek kişisel bilgi toplamayız.' },
        {
          h: '7. Verilerin saklanma süresi',
          body: 'Analitik veriler GameAnalytics tarafından kendi saklama kurallarına göre ve sizi tanımlamayan biçimde tutulur. Reklam verileri Google tarafından kendi politikalarına göre işlenir. Biz kendimiz hiçbir veri saklamayız; analitik verilerin silinmesini isterseniz 30 gün içinde sileriz.',
        },
        {
          h: '8. Seçenekleriniz ve haklarınız',
          body: (
            <>
              <ul>
                <li>Reklam iznini değiştirmek (AEA/BK/İsviçre): oyunda Ayarlar → Gizlilik seçenekleri.</li>
                <li>Tüm veri toplamayı durdurmak: oyunu silin.</li>
                <li>
                  Soru sormak ya da analitik verilerin silinmesini istemek: aşağıdaki adresten bize yazın. Veriler sizinle
                  ilişkilendirilmediği için yardımcı olabilmemiz adına yaklaşık oynadığınız tarihi belirtin.
                </li>
              </ul>
              6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamındaki taleplerinizi de aynı adrese iletebilirsiniz.
            </>
          ),
        },
        { h: '9. Değişiklikler', body: 'Bu politika değişirse yeni sürüm bu sayfada yeni yürürlük tarihiyle yayımlanır.' },
        { h: '10. İletişim', body: <>Enes Akköse – {mail}</> },
      ],
    },
    support: {
      title: 'Destek',
      description: 'Combo Cannon yardım: satın almalar, iadeler, ilerleme ve reklamlar.',
      sub: 'Genellikle iki iş günü içinde cevap veriyoruz',
      cta: 'Bize yaz',
      hint: 'Lütfen telefon modelini, iOS veya Android sürümünü ve satın alma sorunlarında satın alma tarihini yaz.',
      faqs: [
        {
          q: 'Satın aldım ama ürün gelmedi',
          a: (
            <>
              Oyunu internete bağlıyken yeniden aç; bekleyen satın almalar otomatik teslim edilir. “Reklamları Kaldır” ve Başlangıç Paketi
              için Ayarlar’da ya da Mağaza’nın Jeton sekmesinde <b>Satın alımları geri yükle</b>’ye dokun.
            </>
          ),
        },
        { q: 'İadeyi nasıl alırım?', a: <>İadeleri satın aldığın mağaza yapar: Apple ({apple}) ya da Google Play ({gplay}).</> },
        {
          q: 'İlerlemem kayboldu',
          a: 'İlerleme yalnızca cihazında saklanır; oyunu silmek onu da siler. Kalıcı satın almalar geri yüklenebilir; harcanmış jeton, can topu ve yardımcılar geri yüklenemez.',
        },
        {
          q: 'Reklamlar',
          a: '“Reklamları Kaldır” oyunlar arasındaki reklamları kaldırır. Ödül için kendi isteğinle izlediğin reklamlar kullanılabilir kalır. AEA, Birleşik Krallık ve İsviçre’de reklam iznini Ayarlar → Gizlilik seçenekleri’nden değiştirebilirsin.',
        },
      ],
    },
  },

  es: {
    langName: 'Español',
    nav: { support: 'Soporte', privacy: 'Privacidad', home: 'Inicio' },
    home: {
      title: 'Combo Cannon',
      description: 'Apunta, dispara y mete la bola por el agujero de los blancos móviles de la feria. Un arcade rápido de un solo dedo para iPhone.',
      tagline: '¡Tira hacia atrás, apunta y dispara tu cañón a través de los blancos móviles de una feria llena de color!',
      download: 'Descárgalo en el App Store',
      downloadPlay: 'Disponible en Google Play',
      why: 'Por qué te encantará',
      features: [
        { title: 'Combos de fuego', text: 'Encadena tiros perfectos para multiplicadores, modo fiebre y pases dobles.' },
        { title: 'Más de 30 mundos', text: 'Feria, tierra de caramelos, cumbres nevadas, noche de neón, isla de lava y más.' },
        { title: 'Bolas locas', text: 'Desbloquea bolas animadas de lava, galaxia, neón, oro y arcoíris.' },
      ],
      note: 'Gratis. Contiene anuncios y compras opcionales dentro de la app. Se juega sin conexión.',
    },
    privacy: {
      title: 'Política de privacidad',
      description: 'Qué datos recoge Combo Cannon, por qué y qué opciones tienes.',
      effective: 'Fecha de entrada en vigor: 2 de diciembre de 2026',
      intro:
        'Combo Cannon (“el juego”) está creado por Enes Akköse (“nosotros”). Esta política explica qué datos recoge el juego, por qué y qué opciones tienes. El juego no tiene cuentas: nunca te pedimos tu nombre, correo electrónico ni número de teléfono.',
      collectedH: '1. Datos que recoge el juego',
      th: ['Qué', 'Por qué', 'Compartido con'],
      rows: [
        [
          'Un identificador de instalación aleatorio creado por el juego (no es tu Apple ID, tu cuenta de Google ni tu identificador publicitario), modelo de dispositivo, versión de iOS o Android, versión de la app, idioma',
          'Analítica del juego: detectar fallos, equilibrar la dificultad y mejorar el juego',
          'GameAnalytics',
        ],
        [
          'Eventos de juego (p. ej. blancos alcanzados, disparos, ayudas usadas, visitas a la tienda) y eventos de compra (producto y precio, nunca datos de pago)',
          'Analítica del juego',
          'GameAnalytics',
        ],
        ['Datos usados para mostrar anuncios (ver sección 3)', 'Mostrar y medir anuncios, prevenir el fraude', 'Google AdMob'],
      ],
      sections: [
        {
          h: '',
          body: 'Estos datos no están vinculados a tu identidad y no se usan para rastrearte en apps o sitios web de otras empresas. El juego no solicita el permiso de Transparencia de Seguimiento de Apps y no lee tu identificador publicitario (IDFA). En Android, Google AdMob puede usar el ID de publicidad del dispositivo; puedes restablecerlo o eliminarlo en los ajustes del teléfono.',
        },
        {
          h: '2. Compras dentro de la app',
          body: 'Todas las compras las gestiona la tienda desde la que descargaste el juego: Apple (App Store) o Google (Google Play). Nunca vemos ni guardamos tus datos de pago. La tienda indica al juego qué artículo se compró para poder entregarlo.',
        },
        {
          h: '3. Publicidad (Google AdMob)',
          body: (
            <>
              El juego muestra anuncios de Google AdMob. Para servir y medir los anuncios, Google puede recoger información como el tipo de
              dispositivo, el sistema operativo, la dirección IP (para estimar una ubicación aproximada) y cómo interactúas con los anuncios. Si
              estás en el Espacio Económico Europeo, el Reino Unido o Suiza, el juego te pide consentimiento mediante el formulario de Google
              antes de mostrar anuncios personalizados; puedes cambiar tu elección en cualquier momento en{' '}
              <b>Ajustes → Opciones de privacidad</b>. Comprar “Quitar anuncios” desactiva los anuncios entre partidas (los anuncios que
              decides ver a cambio de una recompensa siguen disponibles). Más información:{' '}
              {gPartner('es', 'cómo usa Google la información de los sitios o apps que utilizan sus servicios')} y la{' '}
              {gPrivacy('es', 'Política de privacidad de Google')}.
            </>
          ),
        },
        {
          h: '4. Analítica (GameAnalytics)',
          body: (
            <>
              Usamos GameAnalytics para entender cómo se juega. Recibe el identificador de instalación aleatorio y los datos de juego indicados
              arriba. Consulta la {ga('política de privacidad de GameAnalytics')}.
            </>
          ),
        },
        {
          h: '5. Datos guardados en tu dispositivo',
          body: 'Tu progreso, monedas, artículos comprados, ajustes y un registro local de eventos se guardan solo en tu dispositivo. Si borras el juego, se borran. Los artículos permanentes comprados con dinero (como Quitar anuncios) se pueden recuperar con “Restaurar compras”.',
        },
        { h: '6. Menores', body: 'El juego no está dirigido a menores de 13 años y no recogemos a sabiendas información personal de ellos.' },
        {
          h: '7. Cuánto tiempo se guardan los datos',
          body: 'GameAnalytics conserva los datos de analítica según sus propias normas y solo de forma que no te identifica. Google trata los datos publicitarios según sus propias políticas. Nosotros no guardamos ningún dato; si nos pides borrar datos de analítica, lo hacemos en un plazo de 30 días.',
        },
        {
          h: '8. Tus opciones y derechos',
          body: (
            <ul>
              <li>Cambiar el consentimiento de anuncios (EEE/Reino Unido/Suiza): Ajustes → Opciones de privacidad en el juego.</li>
              <li>Detener toda recogida de datos: borra el juego.</li>
              <li>
                Hacer una pregunta o pedir que se borren los datos de analítica: escríbenos abajo. Como los datos no están vinculados a ti,
                indica la fecha aproximada en que jugaste para que podamos ayudarte.
              </li>
            </ul>
          ),
        },
        { h: '9. Cambios', body: 'Si esta política cambia, la nueva versión se publicará en esta página con una nueva fecha de entrada en vigor.' },
        { h: '10. Contacto', body: <>Enes Akköse – {mail}</> },
      ],
    },
    support: {
      title: 'Soporte',
      description: 'Ayuda con Combo Cannon: compras, reembolsos, progreso y anuncios.',
      sub: 'Solemos responder en dos días laborables',
      cta: 'Escríbenos',
      hint: 'Indica el modelo de tu teléfono, la versión de iOS o Android y, para compras, la fecha de la compra.',
      faqs: [
        {
          q: 'Compré algo pero no lo recibí',
          a: (
            <>
              Vuelve a abrir el juego con conexión a internet; las compras pendientes se entregan automáticamente. Para “Quitar anuncios” y el
              Pack de inicio, ve a Ajustes o a la pestaña Monedas de la Tienda y toca <b>Restaurar compras</b>.
            </>
          ),
        },
        { q: '¿Cómo consigo un reembolso?', a: <>Los reembolsos los gestiona la tienda donde compraste: Apple ({apple}) o Google Play ({gplay}).</> },
        {
          q: 'He perdido mi progreso',
          a: 'El progreso se guarda solo en tu dispositivo. Si borras el juego, se borra. Las compras permanentes se pueden restaurar; las monedas, bolas y ayudas ya gastadas no.',
        },
        {
          q: 'Anuncios',
          a: '“Quitar anuncios” elimina los anuncios entre partidas. Los anuncios que decides ver a cambio de una recompensa siguen disponibles. En el EEE, Reino Unido y Suiza puedes cambiar el consentimiento en Ajustes → Opciones de privacidad.',
        },
      ],
    },
  },

  pt: {
    langName: 'Português',
    nav: { support: 'Suporte', privacy: 'Privacidade', home: 'Início' },
    home: {
      title: 'Combo Cannon',
      description: 'Mire, dispare e passe a bola pelo buraco dos alvos móveis do parque. Um arcade rápido de um dedo só para iPhone.',
      tagline: 'Puxe, mire e dispare seu canhão pelos alvos móveis de um parque de diversões colorido!',
      download: 'Baixar na App Store',
      downloadPlay: 'Disponível no Google Play',
      why: 'Por que você vai adorar',
      features: [
        { title: 'Combos de fogo', text: 'Encadeie tiros perfeitos para multiplicadores, modo febre e passes duplos.' },
        { title: '30+ mundos', text: 'Parque, terra dos doces, picos nevados, noite neon, ilha de lava e mais.' },
        { title: 'Bolas malucas', text: 'Desbloqueie bolas animadas de lava, galáxia, neon, ouro e arco-íris.' },
      ],
      note: 'Grátis para jogar. Contém anúncios e compras opcionais no app. Funciona offline.',
    },
    privacy: {
      title: 'Política de Privacidade',
      description: 'Quais dados o Combo Cannon coleta, por quê, e as suas opções.',
      effective: 'Data de vigência: 2 de dezembro de 2026',
      intro:
        'Combo Cannon (“o jogo”) é feito por Enes Akköse (“nós”). Esta política explica quais dados o jogo coleta, por quê e quais opções você tem. O jogo não tem contas: nunca pedimos seu nome, e-mail ou telefone.',
      collectedH: '1. Dados que o jogo coleta',
      th: ['O quê', 'Por quê', 'Compartilhado com'],
      rows: [
        [
          'Um ID de instalação aleatório criado pelo jogo (não é seu ID Apple, sua conta Google nem o identificador de publicidade), modelo do aparelho, versão do iOS ou Android, versão do app, idioma',
          'Análise do jogo: ver falhas, equilibrar a dificuldade e melhorar o jogo',
          'GameAnalytics',
        ],
        [
          'Eventos de jogo (ex.: alvos alcançados, tiros, ajudas usadas, visitas à loja) e eventos de compra (produto e preço, nunca dados de pagamento)',
          'Análise do jogo',
          'GameAnalytics',
        ],
        ['Dados usados para exibir anúncios (ver seção 3)', 'Exibir e medir anúncios, evitar fraudes', 'Google AdMob'],
      ],
      sections: [
        {
          h: '',
          body: 'Esses dados não são vinculados à sua identidade e não são usados para rastrear você em apps ou sites de outras empresas. O jogo não pede a permissão de Transparência de Rastreamento de Apps e não lê seu identificador de publicidade (IDFA). No Android, o Google AdMob pode usar o ID de publicidade do aparelho; você pode redefini-lo ou excluí-lo nas configurações do celular.',
        },
        {
          h: '2. Compras no app',
          body: 'As compras são processadas inteiramente pela loja de onde você baixou o jogo: Apple (App Store) ou Google (Google Play). Nunca vemos nem guardamos seus dados de pagamento. A loja informa ao jogo qual item foi comprado para que ele seja entregue.',
        },
        {
          h: '3. Publicidade (Google AdMob)',
          body: (
            <>
              O jogo exibe anúncios do Google AdMob. Para exibir e medir anúncios, o Google pode coletar informações como tipo de aparelho,
              sistema operacional, endereço IP (para estimar uma localização aproximada) e como você interage com os anúncios. Se você estiver no
              Espaço Econômico Europeu, no Reino Unido ou na Suíça, o jogo pede seu consentimento pelo formulário do Google antes de exibir
              anúncios personalizados; você pode mudar sua escolha a qualquer momento em <b>Ajustes → Opções de privacidade</b>. Comprar
              “Remover anúncios” desativa os anúncios entre partidas (anúncios que você escolhe assistir em troca de recompensa continuam
              disponíveis). Saiba mais: {gPartner('pt-BR', 'como o Google usa informações de sites ou apps que usam seus serviços')} e a{' '}
              {gPrivacy('pt-BR', 'Política de Privacidade do Google')}.
            </>
          ),
        },
        {
          h: '4. Análise (GameAnalytics)',
          body: (
            <>
              Usamos o GameAnalytics para entender como o jogo é jogado. Ele recebe o ID de instalação aleatório e os dados de jogo listados
              acima. Veja a {ga('política de privacidade do GameAnalytics')}.
            </>
          ),
        },
        {
          h: '5. Dados guardados no seu aparelho',
          body: 'Seu progresso, moedas, itens comprados, ajustes e um registro local de eventos ficam salvos apenas no seu aparelho. Apagar o jogo apaga tudo. Itens permanentes comprados com dinheiro (como Remover anúncios) podem ser recuperados com “Restaurar compras”.',
        },
        { h: '6. Crianças', body: 'O jogo não é direcionado a crianças menores de 13 anos e não coletamos intencionalmente informações pessoais delas.' },
        {
          h: '7. Por quanto tempo os dados são guardados',
          body: 'Os dados de análise são mantidos pelo GameAnalytics conforme suas próprias regras e apenas de forma que não identifica você. Os dados de publicidade são tratados pelo Google conforme as políticas dele. Nós não guardamos nenhum dado; se você pedir a exclusão dos dados de análise, fazemos isso em até 30 dias.',
        },
        {
          h: '8. Suas opções e direitos',
          body: (
            <ul>
              <li>Mudar o consentimento de anúncios (EEE/Reino Unido/Suíça): Ajustes → Opções de privacidade no jogo.</li>
              <li>Parar toda a coleta de dados: apague o jogo.</li>
              <li>
                Fazer uma pergunta ou pedir a exclusão dos dados de análise: fale conosco abaixo. Como os dados não são vinculados a você,
                informe a data aproximada em que jogou para podermos ajudar. Pedidos com base na LGPD podem ser enviados ao mesmo endereço.
              </li>
            </ul>
          ),
        },
        { h: '9. Alterações', body: 'Se esta política mudar, a nova versão será publicada nesta página com uma nova data de vigência.' },
        { h: '10. Contato', body: <>Enes Akköse – {mail}</> },
      ],
    },
    support: {
      title: 'Suporte',
      description: 'Ajuda com o Combo Cannon: compras, reembolsos, progresso e anúncios.',
      sub: 'Costumamos responder em até dois dias úteis',
      cta: 'Fale conosco',
      hint: 'Informe o modelo do seu celular, a versão do iOS ou Android e, para compras, a data da compra.',
      faqs: [
        {
          q: 'Comprei algo, mas não recebi',
          a: (
            <>
              Abra o jogo de novo com internet; compras pendentes são entregues automaticamente. Para “Remover anúncios” e o Pacote Inicial, vá
              em Ajustes ou na aba Moedas da Loja e toque em <b>Restaurar compras</b>.
            </>
          ),
        },
        { q: 'Como peço reembolso?', a: <>Os reembolsos são feitos pela loja onde você comprou: Apple ({apple}) ou Google Play ({gplay}).</> },
        {
          q: 'Perdi meu progresso',
          a: 'O progresso fica salvo só no seu aparelho. Apagar o jogo apaga o progresso. Compras permanentes podem ser restauradas; moedas, bolas e ajudas já usadas, não.',
        },
        {
          q: 'Anúncios',
          a: '“Remover anúncios” remove os anúncios entre partidas. Anúncios que você escolhe assistir em troca de recompensa continuam disponíveis. No EEE, Reino Unido e Suíça você pode mudar o consentimento em Ajustes → Opções de privacidade.',
        },
      ],
    },
  },

  de: {
    langName: 'Deutsch',
    nav: { support: 'Support', privacy: 'Datenschutz', home: 'Start' },
    home: {
      title: 'Combo Cannon',
      description: 'Zielen, feuern und den Ball durch das Loch bewegter Jahrmarkt-Ziele schießen. Ein schnelles Ein-Finger-Arcadespiel fürs iPhone.',
      tagline: 'Zieh zurück, ziele und schieß deine Kanone durch die beweglichen Ziele eines bunten Jahrmarkts!',
      download: 'Laden im App Store',
      downloadPlay: 'Jetzt bei Google Play',
      why: 'Darum wirst du es lieben',
      features: [
        { title: 'Feurige Combos', text: 'Reihe perfekte Schüsse aneinander für Multiplikatoren, Fieber-Modus und Doppeltreffer.' },
        { title: '30+ Welten', text: 'Jahrmarkt, Zuckerland, verschneite Gipfel, Neon-Nacht, Lava-Insel und mehr.' },
        { title: 'Verrückte Bälle', text: 'Schalte animierte Lava-, Galaxie-, Neon-, Gold- und Regenbogenbälle frei.' },
      ],
      note: 'Kostenlos spielbar. Enthält Werbung und optionale In-App-Käufe. Offline spielbar.',
    },
    privacy: {
      title: 'Datenschutzerklärung',
      description: 'Welche Daten Combo Cannon erhebt, warum, und welche Wahl du hast.',
      effective: 'Gültig ab: 2. Dezember 2026',
      intro:
        'Combo Cannon („das Spiel“) wird von Enes Akköse („wir“) entwickelt. Diese Erklärung beschreibt, welche Daten das Spiel erhebt, warum, und welche Wahlmöglichkeiten du hast. Das Spiel hat keine Konten: Wir fragen nie nach deinem Namen, deiner E-Mail-Adresse oder Telefonnummer.',
      collectedH: '1. Daten, die das Spiel erhebt',
      th: ['Was', 'Warum', 'Geteilt mit'],
      rows: [
        [
          'Eine zufällige, vom Spiel erzeugte Installations-ID (nicht deine Apple-ID, dein Google-Konto oder deine Werbe-ID), Gerätemodell, iOS- oder Android-Version, App-Version, Sprache',
          'Spielanalyse: Abstürze erkennen, Schwierigkeit ausbalancieren und das Spiel verbessern',
          'GameAnalytics',
        ],
        [
          'Spielereignisse (z. B. erreichte Ziele, Schüsse, genutzte Helfer, Shop-Besuche) und Kaufereignisse (Produkt und Preis, niemals Zahlungsdaten)',
          'Spielanalyse',
          'GameAnalytics',
        ],
        ['Daten zur Anzeige von Werbung (siehe Abschnitt 3)', 'Werbung anzeigen und messen, Betrug verhindern', 'Google AdMob'],
      ],
      sections: [
        {
          h: '',
          body: 'Diese Daten sind nicht mit deiner Identität verknüpft und werden nicht verwendet, um dich über Apps oder Websites anderer Unternehmen hinweg zu verfolgen. Das Spiel fragt nicht nach der Erlaubnis zur App-Tracking-Transparenz und liest deine Werbe-ID (IDFA) nicht aus. Unter Android kann Google AdMob die Werbe-ID des Geräts nutzen; du kannst sie in den Einstellungen deines Handys zurücksetzen oder löschen.',
        },
        {
          h: '2. In-App-Käufe',
          body: 'Käufe werden vollständig von dem Store abgewickelt, aus dem du das Spiel geladen hast: Apple (App Store) oder Google (Google Play). Wir sehen oder speichern deine Zahlungsdaten nie. Der Store teilt dem Spiel mit, welcher Artikel gekauft wurde, damit er geliefert werden kann.',
        },
        {
          h: '3. Werbung (Google AdMob)',
          body: (
            <>
              Das Spiel zeigt Werbung von Google AdMob. Um Werbung auszuliefern und zu messen, kann Google Informationen wie Gerätetyp,
              Betriebssystem, IP-Adresse (zur Schätzung eines ungefähren Standorts) und deine Interaktion mit Anzeigen erheben. Wenn du dich im
              Europäischen Wirtschaftsraum, im Vereinigten Königreich oder in der Schweiz befindest, bittet dich das Spiel über das
              Einwilligungsformular von Google um Zustimmung, bevor personalisierte Werbung gezeigt wird; du kannst deine Wahl jederzeit unter{' '}
              <b>Einstellungen → Datenschutzoptionen</b> ändern. Der Kauf von „Werbung entfernen“ schaltet die Werbung zwischen den Runden ab
              (Werbung, die du freiwillig für eine Belohnung ansiehst, bleibt verfügbar). Mehr dazu:{' '}
              {gPartner('de', 'wie Google Daten von Websites oder Apps verwendet, die seine Dienste nutzen')} und die{' '}
              {gPrivacy('de', 'Datenschutzerklärung von Google')}.
            </>
          ),
        },
        {
          h: '4. Analyse (GameAnalytics)',
          body: (
            <>
              Wir nutzen GameAnalytics, um zu verstehen, wie das Spiel gespielt wird. GameAnalytics erhält die zufällige Installations-ID und die
              oben genannten Spieldaten. Siehe die {ga('Datenschutzerklärung von GameAnalytics')}.
            </>
          ),
        },
        {
          h: '5. Auf deinem Gerät gespeicherte Daten',
          body: 'Dein Fortschritt, Münzen, gekaufte Artikel, Einstellungen und ein lokales Ereignisprotokoll werden nur auf deinem Gerät gespeichert. Wenn du das Spiel löschst, werden sie gelöscht. Dauerhafte Käufe (z. B. Werbung entfernen) lassen sich mit „Käufe wiederherstellen“ zurückholen.',
        },
        { h: '6. Kinder', body: 'Das Spiel richtet sich nicht an Kinder unter 13 Jahren, und wir erheben wissentlich keine personenbezogenen Daten von ihnen.' },
        {
          h: '7. Speicherdauer',
          body: 'Analysedaten werden von GameAnalytics nach dessen eigenen Regeln und nur in einer Form gespeichert, die dich nicht identifiziert. Werbedaten verarbeitet Google nach seinen eigenen Richtlinien. Wir selbst speichern keine Daten; wenn du die Löschung von Analysedaten verlangst, erledigen wir das innerhalb von 30 Tagen.',
        },
        {
          h: '8. Deine Wahlmöglichkeiten und Rechte',
          body: (
            <ul>
              <li>Werbe-Einwilligung ändern (EWR/UK/Schweiz): Einstellungen → Datenschutzoptionen im Spiel.</li>
              <li>Jede Datenerhebung beenden: das Spiel löschen.</li>
              <li>
                Fragen oder Löschung der Analysedaten (Rechte nach DSGVO): schreib uns unten. Da die Daten nicht mit dir verknüpft sind, nenne
                bitte das ungefähre Datum, an dem du gespielt hast, damit wir helfen können.
              </li>
            </ul>
          ),
        },
        { h: '9. Änderungen', body: 'Wenn sich diese Erklärung ändert, wird die neue Fassung mit neuem Gültigkeitsdatum auf dieser Seite veröffentlicht.' },
        { h: '10. Kontakt', body: <>Enes Akköse – {mail}</> },
      ],
    },
    support: {
      title: 'Support',
      description: 'Hilfe zu Combo Cannon: Käufe, Erstattungen, Fortschritt und Werbung.',
      sub: 'Wir antworten meist innerhalb von zwei Werktagen',
      cta: 'Schreib uns',
      hint: 'Bitte nenne dein Handymodell, die iOS- oder Android-Version und bei Käufen das Kaufdatum.',
      faqs: [
        {
          q: 'Ich habe etwas gekauft, aber nicht erhalten',
          a: (
            <>
              Öffne das Spiel erneut mit Internetverbindung; ausstehende Käufe werden automatisch geliefert. Für „Werbung entfernen“ und das
              Starterpaket gehe zu Einstellungen oder in den Münzen-Tab im Shop und tippe auf <b>Käufe wiederherstellen</b>.
            </>
          ),
        },
        { q: 'Wie bekomme ich eine Erstattung?', a: <>Erstattungen laufen über den Store, in dem du gekauft hast: Apple ({apple}) oder Google Play ({gplay}).</> },
        {
          q: 'Mein Fortschritt ist weg',
          a: 'Der Fortschritt wird nur auf deinem Gerät gespeichert. Wenn du das Spiel löschst, ist er weg. Dauerhafte Käufe lassen sich wiederherstellen; verbrauchte Münzen, Bälle und Helfer nicht.',
        },
        {
          q: 'Werbung',
          a: '„Werbung entfernen“ entfernt die Werbung zwischen den Runden. Werbung, die du freiwillig für eine Belohnung ansiehst, bleibt verfügbar. Im EWR, in UK und der Schweiz kannst du die Einwilligung unter Einstellungen → Datenschutzoptionen ändern.',
        },
      ],
    },
  },
}
