import Link from 'next/link'

export default function Page() {
  return (
    <>
      <h1>my-controls</h1>
      <p>
        my-controls is a personal statistics panel. Its owner uses it to see the numbers of their own YouTube channels and apps on one page. It
        runs on the owner’s computer and is not offered to anyone else.
      </p>
      <section>
        <h2>What it does</h2>
        <ul>
          <li>Shows views, likes, comments, average percentage watched and new subscribers for the owner’s YouTube videos.</li>
          <li>Shows those numbers beside the owner’s app downloads, day by day.</li>
        </ul>
      </section>
      <section>
        <h2>Why it asks for Google access</h2>
        <p>
          The owner signs in with Google so the panel can read the statistics of their channels. The access is read-only: the panel cannot upload,
          change or delete anything. The <Link href='/my-controls/privacy-policy'>privacy policy</Link> says what is read and where it is kept.
        </p>
      </section>
    </>
  )
}
