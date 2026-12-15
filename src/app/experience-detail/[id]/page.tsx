import type { Metadata } from 'next'
import { cards } from '@/components/blocks/ui/expandable-card-data'
import CardDetail from '@/app/components/detail-project'

type Props = { params: Promise<{ id: string }> }

export function generateStaticParams() {
  return cards.map(card => ({ id: card.title }))
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const decodedId = safeDecode(id)
  const card = cards.find(item => item.title === decodedId)
  if (!card) return { title: 'Project not found', robots: { index: false } }
  return {
    title: card.title, description: card.description,
    alternates: { canonical: `/experience-detail/${encodeURIComponent(card.title)}` },
  }
}

export default async function ProjectDetail({ params }: Props) {
  return <CardDetail id={safeDecode((await params).id)} />
}
