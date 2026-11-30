import { notFound } from 'next/navigation'
import { LANGS, isLang } from '../../_ui/content'
import { SupportPage, meta } from '../../_ui/pages'

export const dynamicParams = false
export const generateStaticParams = () => LANGS.filter((l) => l !== 'en').map((lang) => ({ lang }))

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props) {
  const { lang } = await params
  return isLang(lang) ? meta(lang, 'support') : {}
}

export default async function Page({ params }: Props) {
  const { lang } = await params
  if (!isLang(lang) || lang === 'en') notFound()
  return <SupportPage lang={lang} />
}
