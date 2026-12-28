import type { Metadata } from 'next'
import Link from 'next/link'

// Google's OAuth settings need a public home page and privacy policy for the panel. Reachable by link, not by search.
export const metadata: Metadata = {
  title: { default: 'my-controls', template: '%s | my-controls' },
  description: 'A personal, read-only statistics panel.',
  openGraph: { title: 'my-controls', description: 'A personal, read-only statistics panel.', images: [] },
  twitter: { card: 'summary', title: 'my-controls', description: 'A personal, read-only statistics panel.', images: [] },
  keywords: null,
  robots: { index: false, follow: false },
}

const link = 'underline underline-offset-4'

export default function MyControlsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className='min-h-dvh bg-neutral-950 text-neutral-200'>
      <div className='mx-auto flex max-w-2xl flex-col gap-10 px-6 py-16 leading-7'>
        <main className='flex flex-col gap-8 [&_a]:underline [&_a]:underline-offset-4 [&_h1]:text-3xl [&_h1]:font-semibold [&_h1]:text-white [&_h2]:mb-2 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-white [&_li]:ml-5 [&_li]:list-disc'>
          {children}
        </main>
        <footer className='flex gap-6 border-t border-neutral-800 pt-6 text-sm'>
          <Link className={link} href='/my-controls'>
            my-controls
          </Link>
          <Link className={link} href='/my-controls/privacy-policy'>
            Privacy policy
          </Link>
        </footer>
      </div>
    </div>
  )
}
