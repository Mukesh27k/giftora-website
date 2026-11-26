import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { CampaignPostCanvas } from '@/components/campaign-post'
import { campaignPosts } from '@/lib/campaign'

export function generateStaticParams() {
  return campaignPosts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = campaignPosts.find((p) => p.slug === slug)
  return { title: post ? `Campaign · ${post.label}` : 'Campaign', robots: { index: false } }
}

export default async function CampaignPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = campaignPosts.find((p) => p.slug === slug)
  if (!post) notFound()
  return <CampaignPostCanvas post={post} />
}
