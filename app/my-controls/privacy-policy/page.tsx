import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Privacy policy' }

export default function Page() {
  return (
    <>
      <div>
        <h1>Privacy policy</h1>
        <p className='mt-2 text-sm text-neutral-400'>my-controls. Last updated: 28 December 2026</p>
      </div>
      <p>
        my-controls is a personal statistics panel, used only by its owner on their own computer. It reads data through YouTube API Services, for
        the YouTube channels its owner connects.
      </p>
      <section>
        <h2>What it reads</h2>
        <ul>
          <li>The channel’s public videos: title, publish time, views, likes and comment count.</li>
          <li>YouTube Analytics for the channel: daily views, new subscribers and average percentage watched.</li>
        </ul>
        <p className='mt-2'>It asks Google for read-only access. It does not read viewers’ names, comment texts, emails or contacts.</p>
      </section>
      <section>
        <h2>How it is used</h2>
        <p>Only to show these numbers to the owner. They are not used for advertising or to train AI models.</p>
      </section>
      <section>
        <h2>Where it is kept</h2>
        <p>
          The numbers and the Google access key are stored only on the owner’s computer. They are never sent to this website or to any other
          server, and are not sold or shared with anyone.
        </p>
      </section>
      <section>
        <h2>How long, and how to remove it</h2>
        <p>
          The numbers stay until the owner deletes the panel’s files. Access can be ended at any time on{' '}
          <a href='https://myaccount.google.com/connections'>Google’s connections page</a>.
        </p>
      </section>
      <section>
        <h2>Google and YouTube</h2>
        <p>
          my-controls follows the{' '}
          <a href='https://developers.google.com/terms/api-services-user-data-policy'>Google API Services User Data Policy</a>, including its
          Limited Use requirements. Its use of YouTube is also covered by the <a href='https://www.youtube.com/t/terms'>YouTube Terms of Service</a>{' '}
          and the <a href='https://policies.google.com/privacy'>Google Privacy Policy</a>.
        </p>
      </section>
      <section>
        <h2>Contact</h2>
        <p>
          Through the contact details on <Link href='/'>this website’s home page</Link>.
        </p>
      </section>
    </>
  )
}
