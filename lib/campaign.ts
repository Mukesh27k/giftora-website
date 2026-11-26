export type CampaignPost = {
  slug: string
  number: string
  label: string
  headline: string
  subtext: string
  visual: string
  png: string
  tone: 'dark' | 'light'
  alt: string
}

export const campaignPosts: CampaignPost[] = [
  {
    slug: 'brand-introduction',
    number: '01',
    label: 'Brand Introduction',
    headline: 'The Art of Gifting.',
    subtext: 'Beautiful gifts. Meaningful moments.',
    visual: '/campaign/post-brand.png',
    png: '/campaign/giftora-post-01-brand.png',
    tone: 'dark',
    alt: 'GIFTORA campaign post: "The Art of Gifting. Beautiful gifts. Meaningful moments." over a burgundy gift box with a gold bow',
  },
  {
    slug: 'personalized-gifts',
    number: '02',
    label: 'Personalized Gifts',
    headline: 'Made Personal. Made Memorable.',
    subtext: 'Turn your favourite memories into timeless gifts.',
    visual: '/campaign/post-personal.png',
    png: '/campaign/giftora-post-02-personalized.png',
    tone: 'light',
    alt: 'GIFTORA campaign post: "Made Personal. Made Memorable. Turn your favourite memories into timeless gifts." with a gold photo frame and gift box',
  },
  {
    slug: 'luxury-hampers',
    number: '03',
    label: 'Luxury Hampers',
    headline: 'Unwrap Something Extraordinary.',
    subtext: 'Luxury hampers curated with love.',
    visual: '/campaign/post-hamper.png',
    png: '/campaign/giftora-post-03-hampers.png',
    tone: 'dark',
    alt: 'GIFTORA campaign post: "Unwrap Something Extraordinary. Luxury hampers curated with love." over a premium gift hamper',
  },
]
